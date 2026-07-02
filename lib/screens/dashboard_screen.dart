import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../theme.dart';
import '../state/app_state.dart';
import '../widgets/metallic_text.dart';
import '../widgets/luxury_bar_chart.dart';
import '../widgets/glass_card.dart';

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppProvider>();
    final isGold = appState.mode == MetalMode.gold;

    return Scaffold(
      body: SingleChildScrollView(
        child: Column(
          children: [
            _buildHero(context, isGold),
            _buildRatePill(isGold),
            _buildQuickAccess(),
            _buildTransactions(),
          ],
        ),
      ),
    );
  }

  Widget _buildHero(BuildContext context, bool isGold) {
    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        gradient: AppColors.silkHeroGradient,
      ),
      child: SafeArea(
        bottom: false,
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 10),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    children: [
                      _buildAvatar(),
                      const SizedBox(width: 14),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text("Welcome back,",
                              style: TextStyle(
                                  color: Colors.white.withOpacity(0.7),
                                  fontSize: 13)),
                          const Text("Mohammed Sinan",
                              style: TextStyle(
                                  color: Colors.white,
                                  fontSize: 18,
                                  fontWeight: FontWeight.bold)),
                        ],
                      ),
                    ],
                  ),
                  _buildNotificationIcon(),
                ],
              ),
            ),
            const SizedBox(height: 20),
            _buildMetalToggle(context),
            const SizedBox(height: 20),
            _buildBalance(isGold),
            const SizedBox(height: 30),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: LuxuryBarChart(isGold: isGold),
            ),
            const SizedBox(height: 40),
          ],
        ),
      ),
    );
  }

  Widget _buildAvatar() {
    return Container(
      width: 44,
      height: 44,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        border: Border.all(color: AppColors.gold500.withOpacity(0.5), width: 1),
        gradient: const LinearGradient(
          colors: [Color(0xFF5482B4), Color(0xFF0A3D6E)],
        ),
      ),
      child: const Center(
        child: Text("MS",
            style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.bold,
                fontSize: 16)),
      ),
    );
  }

  Widget _buildNotificationIcon() {
    return Container(
      width: 40,
      height: 40,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        color: Colors.black.withOpacity(0.2),
        border: Border.all(color: Colors.white.withOpacity(0.1)),
      ),
      child: const Icon(Icons.notifications_none, color: Colors.white, size: 20),
    );
  }

  Widget _buildMetalToggle(BuildContext context) {
    final appState = context.read<AppProvider>();
    final isGold = appState.mode == MetalMode.gold;

    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.05),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: Colors.white.withOpacity(0.1)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          _buildToggleButton("GOLD", isGold, () => appState.setMode(MetalMode.gold)),
          _buildToggleButton("SILVER", !isGold, () => appState.setMode(MetalMode.silver)),
        ],
      ),
    );
  }

  Widget _buildToggleButton(String label, bool isActive, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(999),
          gradient: isActive ? AppColors.goldGradient : null,
        ),
        child: Text(
          label,
          style: TextStyle(
            color: isActive ? Colors.black : Colors.white.withOpacity(0.5),
            fontWeight: FontWeight.bold,
            fontSize: 11,
            letterSpacing: 2,
          ),
        ),
      ),
    );
  }

  Widget _buildBalance(bool isGold) {
    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          crossAxisAlignment: CrossAxisAlignment.baseline,
          textBaseline: TextBaseline.alphabetic,
          children: [
            MetallicText(
                text: "1,248.50", fontSize: 64, isGold: isGold),
            const SizedBox(width: 4),
            MetallicText(text: "oz", fontSize: 24, isGold: isGold),
          ],
        ),
        const SizedBox(height: 8),
        Text(
          "≈ AED 10,482.00",
          style: TextStyle(
            color: Colors.white.withOpacity(0.7),
            fontSize: 14,
          ),
        ),
      ],
    );
  }

  Widget _buildRatePill(bool isGold) {
    return Transform.translate(
      offset: const Offset(0, -28),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 24),
        child: GlassCard(
          borderRadius: 999,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            child: Row(
              children: [
                _buildCoin(isGold),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        "${isGold ? "Gold" : "Silver"} spot rate is pushing higher",
                        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                      ),
                      Text(
                        "+1.24% today",
                        style: TextStyle(color: AppColors.gold700, fontSize: 11, fontWeight: FontWeight.bold),
                      ),
                    ],
                  ),
                ),
                const Icon(Icons.chevron_right, color: AppColors.gold700),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildCoin(bool isGold) {
    return Container(
      width: 32,
      height: 32,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        gradient: isGold ? AppColors.goldGradient : null,
        color: isGold ? null : AppColors.silver300,
      ),
      child: Center(
        child: Text(isGold ? "G" : "S",
            style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 14)),
      ),
    );
  }

  Widget _buildQuickAccess() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionHeader("Quick Access"),
          GridView.count(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            crossAxisCount: 2,
            mainAxisSpacing: 12,
            crossAxisSpacing: 12,
            childAspectRatio: 1.4,
            children: [
              _buildQACard("Buy Gold", "Instant purchase", Icons.add_shopping_cart),
              _buildQACard("Sell Gold", "Liquidate asset", Icons.sell),
              _buildQACard("Vault", "Secure storage", Icons.lock),
              _buildQACard("Heritage", "Legacy plans", Icons.history_edu),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildQACard(String title, String sub, IconData icon) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: AppColors.marbleMuted.withOpacity(0.2)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 10,
            offset: const Offset(0, 4),
          )
        ],
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              gradient: AppColors.goldGradient,
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon, size: 20, color: Colors.black),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
              Text(sub, style: TextStyle(color: AppColors.marbleMuted, fontSize: 11)),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 16),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const Text("View all", style: TextStyle(color: AppColors.gold700, fontSize: 13, fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }

  Widget _buildTransactions() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionHeader("Recent Activity"),
          _buildTxRow("Purchased Gold", "May 24, 2026", "+0.45 oz", true),
          _buildTxRow("Vault Monthly Fee", "May 20, 2026", "-AED 50", false),
          _buildTxRow("Silver Market Sell", "May 15, 2026", "-12.0 oz", false),
        ],
      ),
    );
  }

  Widget _buildTxRow(String title, String date, String amount, bool isUp) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.5),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.black.withOpacity(0.05)),
      ),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: isUp ? AppColors.gold100 : Colors.red.withOpacity(0.1),
            ),
            child: Icon(isUp ? Icons.arrow_downward : Icons.arrow_upward, 
                       color: isUp ? AppColors.gold700 : Colors.red, size: 18),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                Text(date, style: TextStyle(color: AppColors.marbleMuted, fontSize: 12)),
              ],
            ),
          ),
          Text(amount, 
               style: TextStyle(
                 fontWeight: FontWeight.bold, 
                 fontSize: 15,
                 color: isUp ? AppColors.gold700 : Colors.red,
               )),
        ],
      ),
    );
  }
}
