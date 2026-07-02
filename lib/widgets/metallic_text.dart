import 'package:flutter/material.dart';
import '../theme.dart';

class MetallicText extends StatelessWidget {
  final String text;
  final double fontSize;
  final bool isGold;
  final FontWeight fontWeight;

  const MetallicText({
    super.key,
    required this.text,
    this.fontSize = 24,
    this.isGold = true,
    this.fontWeight = FontWeight.w900,
  });

  @override
  Widget build(BuildContext context) {
    final gradient = isGold
        ? AppColors.goldGradient
        : const LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Colors.white,
              AppColors.silver100,
              AppColors.silver300,
              AppColors.silver500,
              AppColors.silver800,
            ],
          );

    return ShaderMask(
      blendMode: BlendMode.srcIn,
      shaderCallback: (bounds) => gradient.createShader(
        Rect.fromLTWH(0, 0, bounds.width, bounds.height),
      ),
      child: Text(
        text,
        style: TextStyle(
          fontSize: fontSize,
          fontWeight: fontWeight,
          letterSpacing: -1.0,
        ),
      ),
    );
  }
}
