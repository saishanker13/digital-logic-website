import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:timezone/data/latest_all.dart' as tz;
import 'package:timezone/timezone.dart' as tz;
import 'package:flutter_timezone/flutter_timezone.dart';
import 'package:permission_handler/permission_handler.dart';
import 'package:android_intent_plus/android_intent.dart';
import 'package:android_intent_plus/flag.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:io' show Platform;

class NotificationService {
  static final NotificationService _instance = NotificationService._internal();
  factory NotificationService() => _instance;
  NotificationService._internal();

  final FlutterLocalNotificationsPlugin _plugin =
      FlutterLocalNotificationsPlugin();

  bool _initialized = false;

  final List<String> _phrases5h = [
    "Just a tiny reminder about '\$title' — future you will be grateful 😌",
    "Your task '\$title' is chilling… maybe you shouldn't 😏",
    "Reminder drop! '\$title' is waiting patiently 🐢",
    "Small nudge 🤏 — '\$title' is still on your list!",
    "'\$title' says hi 👋 don't ghost it",
    "Gentle reminder 🌸 '\$title' is approaching",
    "No pressure 😇 but '\$title' exists",
    "'\$title' is like: 'remember me?' 😶",
    "Hey 👀 just checking… '\$title' still on your radar?",
  ];

  final List<String> _phrases3h = [
    "⏳ 3 hours left! Time to show '\$title' who's boss",
    "Okay okay… now it's getting real ⏳ '\$title' needs attention",
    "'\$title' is slowly becoming urgent 😬",
    "Clock is ticking ⏰ '\$title' won't finish itself",
    "Friendly warning ⚠️ '\$title' deadline approaching",
    "Productivity mode: maybe now? 😅 '\$title'",
    "3 hours left for '\$title'… procrastination window closing 🚪",
    "'\$title' is entering the 'you should start now' zone 😄",
    "Not panic time yet 😌 but maybe start '\$title'",
    "This is your sign 📢 start '\$title'",
  ];

  final List<String> _phrases1h = [
    "🚨 Final hour alert 🚨 '\$title' needs a hero!",
    "Okay NOW we panic 😱 1 hour left for '\$title'",
    "This is not a drill ⚠️ '\$title' deadline incoming!",
    "Speed mode activated ⚡ finish '\$title'!",
    "Last 60 minutes for '\$title'⏰ Procrastination boss fight begins ",
    "🚨 LAST HOUR 🚨 Future you is watching the unfinished'\$title'😭",
    "Emergency meeting between you and '\$title' 🚨",
    "If not now… when? 😭 '\$title' ends in 1 hour",
    "Deadline monster approaching 🐲 finish '\$title'!",
    "FINAL CALL 📢 '\$title' ends soon!",
    "🚨 LAST HOUR 🚨 No more procrastinating — '\$title' needs you!",
  ];

  Future<void> init() async {
    if (_initialized) return;

    tz.initializeTimeZones();

    try {
      final tzInfo = await FlutterTimezone.getLocalTimezone();
      tz.setLocalLocation(tz.getLocation(tzInfo.identifier));
    } catch (e) {
      print('⚠️ NotificationService: Timezone detection failed: \$e');
    }

    const androidSettings =
        AndroidInitializationSettings('@mipmap/ic_launcher');
    const initSettings = InitializationSettings(android: androidSettings);

    final result = await _plugin.initialize(settings: initSettings);
    _initialized = (result == true);
  }

  Future<bool> requestPermissions() async {
    if (!Platform.isAndroid) return true;

    final androidPlugin = _plugin
        .resolvePlatformSpecificImplementation<
            AndroidFlutterLocalNotificationsPlugin>();

    if (androidPlugin != null) {
      await androidPlugin.requestNotificationsPermission();
      await androidPlugin.requestExactAlarmsPermission();
    }

    if (await Permission.ignoreBatteryOptimizations.isDenied) {
      await Permission.ignoreBatteryOptimizations.request();
    }

    return await Permission.notification.isGranted;
  }

  Future<Map<String, String>> getDiagnosticInfo() async {
    final status = <String, String>{};
    status['Timezone'] = tz.local.name;
    status['Local Time'] = DateTime.now().toString();
    status['Notification Permission'] = await Permission.notification.isGranted ? '✅ Granted' : '❌ Denied';
    if (Platform.isAndroid) {
      status['Battery Optimization Ignored'] = await Permission.ignoreBatteryOptimizations.isGranted ? '✅ Yes' : '⚠️ No';
    }
    return status;
  }

  Future<void> openAppSystemSettings() async {
    if (Platform.isAndroid) {
      const intent = AndroidIntent(
        action: 'android.settings.APPLICATION_DETAILS_SETTINGS',
        data: 'package:com.example.flutter_application_1',
        flags: <int>[Flag.FLAG_ACTIVITY_NEW_TASK],
      );
      await intent.launch();
    }
  }

  Future<void> openBatteryOptimizationSettings() async {
    if (Platform.isAndroid) {
      const intent = AndroidIntent(
        action: 'android.settings.IGNORE_BATTERY_OPTIMIZATION_SETTINGS',
        flags: <int>[Flag.FLAG_ACTIVITY_NEW_TASK],
      );
      await intent.launch();
    }
  }

  /// Phrase Cycling Logic: Get next index, increment, and loop.
  Future<int> _getNextIndex(String key, int max) async {
    final prefs = await SharedPreferences.getInstance();
    final index = prefs.getInt(key) ?? 0;
    await prefs.setInt(key, (index + 1) % max);
    return index;
  }

  /// Combined Title Fix: Handles '$title' literal replacement robustly.
  String _processPhrase(String template, String title) {
    // Robustly replace the literal placeholder $title with the task name
    return template.replaceAll('\$title', title);
  }

  Future<void> scheduleTaskReminders(
      String idString, String title, DateTime deadline) async {
    int baseId = idString.hashCode.abs() % 100000;
    await cancelNotifications(idString);

    // Get current cycle indices for all three reminders
    final i5h = await _getNextIndex('phrase_idx_5h', _phrases5h.length);
    final i3h = await _getNextIndex('phrase_idx_3h', _phrases3h.length);
    final i1h = await _getNextIndex('phrase_idx_1h', _phrases1h.length);

    // 5 hours before
    await _scheduleOne(
      id: baseId + 1,
      title: 'Task Reminder',
      body: _processPhrase(_phrases5h[i5h], title),
      scheduledDate: deadline.subtract(const Duration(hours: 5)),
    );

    // 3 hours before
    await _scheduleOne(
      id: baseId + 2,
      title: 'Task Reminder',
      body: _processPhrase(_phrases3h[i3h], title),
      scheduledDate: deadline.subtract(const Duration(hours: 3)),
    );

    // 1 hour before
    await _scheduleOne(
      id: baseId + 3,
      title: '🚨 URGENT REMINDER 🚨',
      body: _processPhrase(_phrases1h[i1h], title),
      scheduledDate: deadline.subtract(const Duration(hours: 1)),
    );
  }

  Future<void> _scheduleOne({
    required int id,
    required String title,
    required String body,
    required DateTime scheduledDate,
  }) async {
    if (scheduledDate.isBefore(DateTime.now())) return;

    try {
      final tzDate = tz.TZDateTime.from(scheduledDate, tz.local);
      await _plugin.zonedSchedule(
        id: id,
        title: title,
        body: body,
        scheduledDate: tzDate,
        notificationDetails: const NotificationDetails(
          android: AndroidNotificationDetails(
            'task_reminders',
            'Task Reminders',
            channelDescription: 'Notifications for task deadlines',
            importance: Importance.max,
            priority: Priority.high,
            icon: '@mipmap/ic_launcher',
            enableVibration: true,
            playSound: true,
            fullScreenIntent: true,
            visibility: NotificationVisibility.public,
            category: AndroidNotificationCategory.reminder,
            styleInformation: BigTextStyleInformation(''),
          ),
        ),
        androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
      );
    } catch (e) {
      print('❌ FAILED to schedule notification \$id: \$e');
    }
  }

  Future<void> cancelNotifications(String idString) async {
    int baseId = idString.hashCode.abs() % 100000;
    await _plugin.cancel(id: baseId + 1);
    await _plugin.cancel(id: baseId + 2);
    await _plugin.cancel(id: baseId + 3);
  }
}
