import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:google_fonts/google_fonts.dart';
import 'dart:convert';
import 'notification_service.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await NotificationService().init();
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Flutter To-Do List',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blueAccent),
        textTheme: GoogleFonts.poppinsTextTheme(),
      ),
      home: const MyHomePage(),
    );
  }
}

class MyHomePage extends StatefulWidget {
  const MyHomePage({super.key});

  @override
  State<MyHomePage> createState() => _MyHomePageState();
}

class _MyHomePageState extends State<MyHomePage> {
  List<Map<String, dynamic>> _tasks = [];

  @override
  void initState() {
    super.initState();
    _loadTasks();
    _initNotifications();
  }

  Future<void> _initNotifications() async {
    final granted = await NotificationService().requestPermissions();
    if (!granted && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('⚠️ Background permissions are restricted! Tap the ⚙️ icon to fix.')),
      );
    }
  }

  // -------------------- Persistence --------------------
  Future<void> _saveTasks() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('tasks', jsonEncode(_tasks));
  }

  Future<void> _loadTasks() async {
    final prefs = await SharedPreferences.getInstance();
    final data = prefs.getString('tasks');
    if (data != null) {
      setState(() {
        _tasks = List<Map<String, dynamic>>.from(jsonDecode(data));
        for (var task in _tasks) {
          if (task['id'] == null) {
            task['id'] = '${task['title']}${task['deadline']}';
          }
        }
      });
      _autoMarkExpired();
      _sortTasks();
    }
  }

  // -------------------- Task Helpers --------------------
  void _sortTasks() {
    _tasks.sort((a, b) =>
        DateTime.parse(a['deadline']).compareTo(DateTime.parse(b['deadline'])));
  }

  void _autoMarkExpired() {
    final now = DateTime.now();
    for (var task in _tasks) {
      final deadline = DateTime.parse(task['deadline']);
      if (deadline.isBefore(now)) task['expired'] = true;
    }
  }

  Color _getTaskColor(Map<String, dynamic> task) {
    if (task['expired'] == true || task['completed'] == true) {
      return Colors.grey.shade400;
    }
    final deadline = DateTime.parse(task['deadline']);
    final diff = deadline.difference(DateTime.now()).inDays;
    if (diff <= 1) return Colors.red.shade200;
    if (diff <= 3) return Colors.yellow.shade200;
    return Colors.green.shade200;
  }

  // -------------------- CRUD --------------------
  void _addTask(String title, DateTime deadline) {
    String idString = '$title${deadline.toIso8601String()}';
    setState(() {
      _tasks.add({
        'id': idString,
        'title': title,
        'deadline': deadline.toIso8601String(),
        'completed': false,
        'expired': false,
      });
    });
    NotificationService().scheduleTaskReminders(idString, title, deadline);
    _autoMarkExpired();
    _sortTasks();
    _saveTasks();
  }

  void _toggleTask(Map<String, dynamic> task, bool? value) {
    if (task['expired'] == true) return; // disabled for expired
    setState(() {
      task['completed'] = value ?? false;
    });
    if (task['completed'] == true) {
      NotificationService().cancelNotifications(task['id']);
    } else {
      NotificationService().scheduleTaskReminders(task['id'], task['title'], DateTime.parse(task['deadline']));
    }
    _saveTasks();
  }

  void _clearCompletedExpired() {
    setState(() {
      for (var t in _tasks) {
        if (t['completed'] == true || t['expired'] == true) {
          NotificationService().cancelNotifications(t['id']);
        }
      }
      _tasks.removeWhere(
          (t) => t['completed'] == true || t['expired'] == true);
    });
    _saveTasks();
  }

  // -------------------- Add / Edit Dialogs --------------------
  void _showAddTaskDialog() {
    final titleController = TextEditingController();
    DateTime? selectedDate;

    showDialog(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setInnerState) {
          return AlertDialog(
            title: const Text("Add Task"),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: titleController,
                  decoration: const InputDecoration(labelText: "Task title"),
                ),
                const SizedBox(height: 12),
                ElevatedButton.icon(
                  icon: const Icon(Icons.calendar_today, size: 18),
                  label: Text(selectedDate == null
                      ? "Pick deadline date & time"
                      : DateFormat('dd/MM/yyyy  HH:mm').format(selectedDate!)),
                  onPressed: () async {
                    final pickedDate = await showDatePicker(
                      context: context,
                      initialDate: DateTime.now(),
                      firstDate:
                          DateTime.now().subtract(const Duration(days: 365)),
                      lastDate: DateTime(2100),
                    );
                    if (pickedDate != null) {
                      if (!context.mounted) return;
                      final pickedTime = await showTimePicker(
                        context: context,
                        initialTime: TimeOfDay.now(),
                      );
                      if (pickedTime != null) {
                        selectedDate = DateTime(
                          pickedDate.year,
                          pickedDate.month,
                          pickedDate.day,
                          pickedTime.hour,
                          pickedTime.minute,
                        );
                        setInnerState(() {});
                      }
                    }
                  },
                ),
              ],
            ),
            actions: [
              TextButton(
                  child: const Text("Cancel"),
                  onPressed: () => Navigator.pop(context)),
              ElevatedButton(
                child: const Text("Add"),
                onPressed: () {
                  if (titleController.text.trim().isNotEmpty &&
                      selectedDate != null) {
                    _addTask(titleController.text.trim(), selectedDate!);
                    Navigator.pop(context);
                  }
                },
              ),
            ],
          );
        },
      ),
    );
  }

  void _editTask(Map<String, dynamic> task) async {
    final titleController = TextEditingController(text: task['title']);
    DateTime newDate = DateTime.parse(task['deadline']);

    await showDialog(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setInnerState) {
          return AlertDialog(
            title: const Text("Edit Task"),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: titleController,
                  decoration: const InputDecoration(labelText: "Task title"),
                ),
                const SizedBox(height: 12),
                ElevatedButton.icon(
                  icon: const Icon(Icons.calendar_today, size: 18),
                  label: Text(
                    DateFormat('dd/MM/yyyy  HH:mm').format(newDate),
                  ),
                  onPressed: () async {
                    final pickedDate = await showDatePicker(
                      context: context,
                      initialDate: newDate,
                      firstDate:
                          DateTime.now().subtract(const Duration(days: 365)),
                      lastDate: DateTime(2100),
                    );
                    if (pickedDate != null) {
                      if (!context.mounted) return;
                      final pickedTime = await showTimePicker(
                        context: context,
                        initialTime: TimeOfDay.fromDateTime(newDate),
                      );
                      if (pickedTime != null) {
                        newDate = DateTime(
                          pickedDate.year,
                          pickedDate.month,
                          pickedDate.day,
                          pickedTime.hour,
                          pickedTime.minute,
                        );
                        setInnerState(() {});
                      }
                    }
                  },
                ),
              ],
            ),
            actions: [
              TextButton(
                  child: const Text("Cancel"),
                  onPressed: () => Navigator.pop(context)),
              ElevatedButton(
                child: const Text("Save"),
                onPressed: () {
                  NotificationService().cancelNotifications(task['id']);
                  setState(() {
                    task['title'] = titleController.text;
                    task['deadline'] = newDate.toIso8601String();
                    task['id'] = '${task['title']}${task['deadline']}';
                  });
                  NotificationService().scheduleTaskReminders(task['id'], task['title'], newDate);
                  _saveTasks();
                  Navigator.pop(context);
                },
              ),
            ],
          );
        },
      ),
    );
    _autoMarkExpired();
    _sortTasks();
    _saveTasks();
  }

  // -------------------- UI --------------------
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.blueAccent,
        title: Text(
          "My To-Do List",
          style: GoogleFonts.poppins(
            fontSize: 22,
            fontWeight: FontWeight.bold,
            color: Colors.white,
          ),
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.delete_sweep),
            tooltip: "Clear expired/completed",
            onPressed: _clearCompletedExpired,
          ),
        ],
      ),
      body: _tasks.isEmpty
          ? const Center(child: Text("No tasks yet!"))
          : ListView.builder(
              itemCount: _tasks.length,
              itemBuilder: (context, i) {
                final task = _tasks[i];
                final color = _getTaskColor(task);
                final deadline =
                    DateFormat('dd/MM/yyyy  HH:mm').format(DateTime.parse(task['deadline']));

                return Card(
                  color: color,
                  margin:
                      const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  child: ListTile(
                    leading: Checkbox(
                      value: task['completed'],
                      onChanged: task['expired'] == true
                          ? null
                          : (val) => _toggleTask(task, val),
                    ),
                    title: Text(
                      task['title'],
                      style: TextStyle(
                        decoration: task['completed']
                            ? TextDecoration.lineThrough
                            : null,
                      ),
                    ),
                    subtitle: Text("Deadline: $deadline"),
                    trailing: IconButton(
                      icon: const Icon(Icons.edit),
                      onPressed: () => _editTask(task),
                    ),
                  ),
                );
              },
            ),
      floatingActionButton: FloatingActionButton(
        onPressed: _showAddTaskDialog,
        tooltip: 'Add Task',
        backgroundColor: Colors.blueAccent,
        child: const Icon(Icons.add),
      ),
    );
  }
}
