import 'package:flutter/material.dart';
import 'package:fl_chart/fl_chart.dart';
import '../theme.dart';

class LuxuryBarChart extends StatelessWidget {
  final bool isGold;

  const LuxuryBarChart({super.key, this.isGold = true});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 180,
      child: BarChart(
        BarChartData(
          alignment: BarChartAlignment.spaceAround,
          maxY: 20,
          barTouchData: BarTouchData(enabled: false),
          titlesData: const FlTitlesData(show: false),
          gridData: const FlGridData(show: false),
          borderData: FlBorderData(show: false),
          barGroups: [
            _makeGroup(0, 10, false),
            _makeGroup(1, 14, false),
            _makeGroup(2, 12, false),
            _makeGroup(3, 18, true), // Today
            _makeGroup(4, 15, false),
            _makeGroup(5, 11, false),
            _makeGroup(6, 13, false),
          ],
        ),
      ),
    );
  }

  BarChartGroupData _makeGroup(int x, double y, bool isToday) {
    return BarChartGroupData(
      x: x,
      barRods: [
        BarChartRodData(
          toY: y,
          width: 22,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(100)),
          gradient: isToday
              ? AppColors.goldGradient
              : LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [
                    Colors.white.withOpacity(0.2),
                    Colors.white.withOpacity(0.05),
                  ],
                ),
          backDrawRodData: BackgroundBarChartRodData(
            show: true,
            toY: 20,
            color: Colors.white.withOpacity(0.05),
          ),
        ),
      ],
    );
  }
}
