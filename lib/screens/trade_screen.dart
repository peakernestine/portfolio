import 'package:flutter/material.dart';
import 'package:fl_chart/fl_chart.dart';
import '../theme.dart';
import '../widgets/metallic_text.dart';
import '../widgets/glass_card.dart';

class TradeScreen extends StatelessWidget {
  const TradeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SingleChildScrollView(
        child: Column(
          children: [
            _buildHeader(context),
            _buildStatStrip(),
            _buildChartCard(),
            _buildCTAs(),
            _buildPlanCard(),
          ],
        ),
      ),
    );
  }

  Widget _buildHeader(BuildContext context) {
    return Container(
      color: AppColors.silkDeep,
      padding: const EdgeInsets.fromLTRB(24, 60, 24, 20),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          IconButton(
            onPressed: () {},
            icon: const Icon(Icons.arrow_back_ios, color: Colors.white, size: 20),
          ),
          const Text(
            "Gold Market Detail",
            style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold),
          ),
          const SizedBox(width: 40),
        ],
      ),
    );
  }

  Widget _buildStatStrip() {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(20),
          boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 10)],
        ),
        child: Row(
          children: [
            _buildStat("SPOT PRICE", "AED 241.50", "per gram"),
            Container(width: 1, height: 40, color: Colors.black.withOpacity(0.05)),
            _buildStat("24H CHANGE", "+1.24%", "AED 3.10"),
          ],
        ),
      ),
    );
  }

  Widget _buildStat(String label, String value, String sub) {
    return Expanded(
      child: Column(
        children: [
          Text(label, style: TextStyle(color: AppColors.marbleMuted, fontSize: 10, fontWeight: FontWeight.bold, letterSpacing: 1.5)),
          const SizedBox(height: 5),
          Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900)),
          Text(sub, style: TextStyle(color: AppColors.marbleMuted, fontSize: 11)),
        ],
      ),
    );
  }

  Widget _buildChartCard() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: GlassCard(
        borderRadius: 22,
        child: Padding(
          padding: const EdgeInsets.all(22),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(width: 6, height: 6, decoration: const BoxDecoration(shape: BoxShape.circle, color: AppColors.gold500)),
                          const SizedBox(width: 8),
                          const Text("LIVE MARKET", style: TextStyle(color: AppColors.gold700, fontSize: 10, fontWeight: FontWeight.bold)),
                        ],
                      ),
                      const Text("Gold / AED", style: TextStyle(fontSize: 19, fontWeight: FontWeight.bold)),
                    ],
                  ),
                  _buildRangeSelector(),
                ],
              ),
              const SizedBox(height: 20),
              SizedBox(
                height: 200,
                child: LineChart(
                  LineChartData(
                    gridData: const FlGridData(show: false),
                    titlesData: const FlTitlesData(show: false),
                    borderData: FlBorderData(show: false),
                    lineBarsData: [
                      LineChartBarData(
                        spots: [
                          const FlSpot(0, 3),
                          const FlSpot(2, 4),
                          const FlSpot(4, 3.5),
                          const FlSpot(6, 5),
                          const FlSpot(8, 4.5),
                          const FlSpot(10, 6),
                        ],
                        isCurved: true,
                        gradient: AppColors.goldGradient,
                        barWidth: 4,
                        dotData: const FlDotData(show: false),
                        belowBarData: BarAreaData(
                          show: true,
                          gradient: LinearGradient(
                            begin: Alignment.topCenter,
                            end: Alignment.bottomCenter,
                            colors: [AppColors.gold300.withOpacity(0.3), Colors.transparent],
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildRangeSelector() {
    return Container(
      padding: const EdgeInsets.all(3),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: Colors.black.withOpacity(0.05)),
      ),
      child: Row(
        children: [
          _buildRangeBtn("1D", true),
          _buildRangeBtn("1W", false),
          _buildRangeBtn("1M", false),
        ],
      ),
    );
  }

  Widget _buildRangeBtn(String label, bool isActive) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(999),
        color: isActive ? AppColors.silkDeep : Colors.transparent,
      ),
      child: Text(label, style: TextStyle(color: isActive ? Colors.white : AppColors.marbleMuted, fontSize: 10, fontWeight: FontWeight.bold)),
    );
  }

  Widget _buildCTAs() {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Row(
        children: [
          Expanded(child: _buildButton("SELL", false)),
          const SizedBox(width: 12),
          Expanded(child: _buildButton("BUY GOLD", true)),
        ],
      ),
    );
  }

  Widget _buildButton(String label, bool isGold) {
    return Container(
      height: 56,
      decoration: BoxDecoration(
        gradient: isGold ? AppColors.goldGradient : null,
        color: isGold ? null : Colors.white,
        borderRadius: BorderRadius.circular(999),
        boxShadow: isGold ? [BoxShadow(color: AppColors.gold500.withOpacity(0.4), blurRadius: 10, offset: const Offset(0, 4))] : null,
        border: isGold ? null : Border.all(color: Colors.black.withOpacity(0.05)),
      ),
      child: Center(
        child: Text(label, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, letterSpacing: 2)),
      ),
    );
  }

  Widget _buildPlanCard() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: Container(
        padding: const EdgeInsets.all(22),
        decoration: BoxDecoration(
          gradient: LinearGradient(colors: [AppColors.gold50, Color(0xFFF2E8C9)]),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: AppColors.gold500.withOpacity(0.3)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text("HERITAGE SAVINGS PLAN", style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, letterSpacing: 2)),
            const SizedBox(height: 10),
            const Text("Start your legacy today", style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900)),
            const SizedBox(height: 5),
            Text("Invest in gold monthly and build a safe future for your family.", style: TextStyle(color: AppColors.marbleMuted, fontSize: 13)),
          ],
        ),
      ),
    );
  }
}
