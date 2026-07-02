import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../theme.dart';

class OnboardingScreen extends StatelessWidget {
  const OnboardingScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        decoration: BoxDecoration(
          gradient: AppColors.silkHeroGradient,
        ),
        child: SafeArea(
          child: Column(
            children: [
              const SizedBox(height: 40),
              _buildSkip(),
              const Spacer(),
              _buildCoinArt(),
              const Spacer(),
              _buildContent(),
              const SizedBox(height: 40),
              _buildCTA(context),
              const SizedBox(height: 40),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildSkip() {
    return Align(
      alignment: Alignment.topRight,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 24),
        child: Text("SKIP", style: TextStyle(color: Colors.white.withOpacity(0.5), fontWeight: FontWeight.bold, fontSize: 13, letterSpacing: 2)),
      ),
    );
  }

  Widget _buildCoinArt() {
    return Stack(
      alignment: Alignment.center,
      children: [
        Container(
          width: 180,
          height: 180,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            gradient: AppColors.goldGradient,
            boxShadow: [
              BoxShadow(color: AppColors.gold500.withOpacity(0.5), blurRadius: 40, spreadRadius: 10),
            ],
          ),
          child: const Center(
            child: Text("A", style: TextStyle(fontSize: 80, fontWeight: FontWeight.w900, color: Color(0xFF2E2206))),
          ),
        ).animate(onPlay: (controller) => controller.repeat())
         .shimmer(duration: 3.seconds, color: Colors.white.withOpacity(0.3))
         .rotate(duration: 20.seconds),
        
        // Orbiting elements
        ...List.generate(3, (index) {
          return TweenAnimationBuilder(
            tween: Tween<double>(begin: 0, end: 2 * 3.14159),
            duration: Duration(seconds: 10 + index * 5),
            builder: (context, double value, child) {
              return Transform.translate(
                offset: Offset(130 * (index == 1 ? 0.8 : 1) * (index % 2 == 0 ? 1 : -1) * (0.5), 130 * (index % 2 == 0 ? -0.5 : 0.5)),
                child: Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    gradient: index == 1 ? null : AppColors.goldGradient,
                    color: index == 1 ? AppColors.silver300 : null,
                  ),
                  child: Center(child: Text(index == 1 ? "S" : "G", style: const TextStyle(fontWeight: FontWeight.bold))),
                ),
              );
            },
          );
        }),
      ],
    );
  }

  Widget _buildContent() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 40),
      child: Column(
        children: [
          const Text("HERITAGE", style: TextStyle(color: AppColors.gold300, fontSize: 11, fontWeight: FontWeight.bold, letterSpacing: 4)),
          const SizedBox(height: 10),
          const Text(
            "Gold & Silver",
            textAlign: TextAlign.center,
            style: TextStyle(color: Colors.white, fontSize: 42, fontWeight: FontWeight.w900, letterSpacing: -1),
          ),
          const SizedBox(height: 20),
          Text(
            "The most secure way to buy, sell, and store physical precious metals.",
            textAlign: TextAlign.center,
            style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 15, height: 1.5),
          ),
        ],
      ),
    ).animate().fadeIn(duration: 1.seconds).slideY(begin: 0.2);
  }

  Widget _buildCTA(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 40),
      child: GestureDetector(
        onTap: () {
          // Navigate to dashboard
        },
        child: Container(
          height: 60,
          width: double.infinity,
          decoration: BoxDecoration(
            gradient: AppColors.goldGradient,
            borderRadius: BorderRadius.circular(999),
            boxShadow: [
              BoxShadow(color: AppColors.gold500.withOpacity(0.4), blurRadius: 20, offset: const Offset(0, 8)),
            ],
          ),
          child: const Center(
            child: Text("GET STARTED", style: TextStyle(color: Color(0xFF2E2206), fontWeight: FontWeight.bold, fontSize: 14, letterSpacing: 2)),
          ),
        ),
      ),
    );
  }
}
