import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'state/app_state.dart';
import 'theme.dart';
import 'app_shell.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AppProvider()),
      ],
      child: const ArekkalApp(),
    ),
  );
}

class ArekkalApp extends StatelessWidget {
  const ArekkalApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Arekkal · Heritage Gold & Silver',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.light, // Default to light marble surface
      home: const AppShell(),
    );
  }
}
