import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'state/app_state.dart';
import 'screens/dashboard_screen.dart';
import 'theme.dart';
import 'widgets/glass_card.dart';

class AppShell extends StatelessWidget {
  const AppShell({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppProvider>();

    return Scaffold(
      extendBody: true,
      body: IndexedStack(
        index: appState.currentIndex,
        children: [
          const DashboardScreen(),
          _placeholderScreen("Portfolio"),
          _placeholderScreen("Trade"),
          _placeholderScreen("Profile"),
        ],
      ),
      bottomNavigationBar: _buildBottomBar(context),
    );
  }

  Widget _buildBottomBar(BuildContext context) {
    final appState = context.read<AppProvider>();
    final currentIndex = appState.currentIndex;

    return Padding(
      padding: const EdgeInsets.fromLTRB(18, 0, 18, 20),
      child: GlassCard(
        borderRadius: 999,
        child: Container(
          height: 66,
          padding: const EdgeInsets.symmetric(horizontal: 10),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceAround,
            children: [
              _buildNavItem(context, 0, Icons.dashboard_outlined, "Home"),
              _buildNavItem(context, 1, Icons.pie_chart_outline, "Assets"),
              _buildNavItem(context, 2, Icons.swap_horiz, "Trade"),
              _buildNavItem(context, 3, Icons.person_outline, "Account"),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildNavItem(BuildContext context, int index, IconData icon, String label) {
    final appState = context.read<AppProvider>();
    final isActive = appState.currentIndex == index;

    return GestureDetector(
      onTap: () => appState.setIndex(index),
      behavior: HitTestBehavior.opaque,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(
            icon,
            color: isActive ? AppColors.gold700 : AppColors.marbleMuted,
            size: 24,
          ),
          const SizedBox(height: 4),
          Text(
            label,
            style: TextStyle(
              color: isActive ? AppColors.gold700 : AppColors.marbleMuted,
              fontSize: 10,
              fontWeight: isActive ? FontWeight.bold : FontWeight.normal,
              letterSpacing: 1.2,
            ),
          ),
        ],
      ),
    );
  }

  Widget _placeholderScreen(String title) {
    return Scaffold(
      body: Center(
        child: Text(title, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
      ),
    );
  }
}
