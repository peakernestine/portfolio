import 'package:flutter/material.dart';

enum MetalMode { gold, silver }

class AppProvider extends ChangeNotifier {
  MetalMode _mode = MetalMode.gold;
  int _currentIndex = 0;

  MetalMode get mode => _mode;
  int get currentIndex => _currentIndex;

  void toggleMode() {
    _mode = _mode == MetalMode.gold ? MetalMode.silver : MetalMode.gold;
    notifyListeners();
  }

  void setMode(MetalMode mode) {
    _mode = mode;
    notifyListeners();
  }

  void setIndex(int index) {
    _currentIndex = index;
    notifyListeners();
  }
}
