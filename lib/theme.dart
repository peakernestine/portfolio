import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppColors {
  // Silk midnight palette
  static const Color silkDeep = Color(0xFF02152B);
  static const Color silkBase = Color(0xFF053060);
  static const Color silkMid = Color(0xFF0A3D6E);
  static const Color silkLight = Color(0xFF0F4E80);
  static const Color silkSheen = Color(0xFF6EAFD7);

  // Reserve Gold
  static const Color gold50 = Color(0xFFFBEFC9);
  static const Color gold100 = Color(0xFFF5E2A5);
  static const Color gold200 = Color(0xFFECCF7C);
  static const Color gold300 = Color(0xFFDDB962);
  static const Color gold400 = Color(0xFFC9A24A);
  static const Color gold500 = Color(0xFFB58A35);
  static const Color gold600 = Color(0xFF8B6E2A);
  static const Color gold700 = Color(0xFF5C4716);

  // Marble Surface
  static const Color marble1 = Color(0xFFFCFBF8);
  static const Color marble2 = Color(0xFFF5F2EA);
  static const Color marble3 = Color(0xFFECE7DA);
  static const Color marbleText = Color(0xFF424657);
  static const Color marbleMuted = Color(0xFF888679);

  // Silver
  static const Color silver100 = Color(0xFFF1F4F8);
  static const Color silver300 = Color(0xFFC0C7D2);
  static const Color silver500 = Color(0xFF7E869A);
  static const Color silver800 = Color(0xFF2A3142);

  static const LinearGradient goldGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [gold100, gold300, gold500, gold700],
  );

  static const LinearGradient silkHeroGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [Color(0xFF1A5F94), silkLight, silkMid, silkBase, silkDeep],
  );
}

class AppTheme {
  static ThemeData get lightTheme {
    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: AppColors.marble1,
      textTheme: GoogleFonts.sourceSans3TextTheme(),
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.gold500,
        primary: AppColors.gold500,
        secondary: AppColors.silkBase,
      ),
    );
  }

  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: AppColors.silkDeep,
      textTheme: GoogleFonts.sourceSans3TextTheme().apply(
        bodyColor: AppColors.marble1,
        displayColor: AppColors.marble1,
      ),
      colorScheme: ColorScheme.fromSeed(
        brightness: Brightness.dark,
        seedColor: AppColors.gold500,
        primary: AppColors.gold500,
        secondary: AppColors.silkLight,
      ),
    );
  }
}
