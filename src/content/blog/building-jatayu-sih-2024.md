---
title: "Building Jatayu: Real-Time Victim Detection for Autonomous Rescue Drones"
description: "Lessons from designing an edge-computing disaster rescue drone system that won Smart India Hackathon 2024."
date: "2025-01-12"
tags: ["edge-ai", "computer-vision", "drones", "sih-2024"]
image: "/blog/building-jatayu-sih-2024.svg"
imageAlt: "Autonomous rescue drone scanning terrain contours with an amber beam and wireframe grid"
---

When a disaster strikes, the first few minutes decide everything. Connectivity is unreliable, visibility is poor, and waiting to stream raw HD video back to a cloud server isn't practical. That was the core constraint behind **Jatayu**, the autonomous rescue drone system my team built for **Smart India Hackathon 2024** — which went on to win the ₹1 Lakh prize from the Government of India.

## Why Edge Computing Matters in Disasters

In controlled demos, cloud inference looks effortless. In a real search-and-rescue environment, you can't assume stable 4G/5G coverage. Moving inference directly onto edge hardware changed every architectural decision:

- **Latency over maximum model size**: A lightweight detector running consistently beats a massive model that stalls behind a bad uplink.
- **Resilient telemetry**: Instead of streaming raw frames constantly, transmit structured coordinates and confidence metadata whenever a victim is detected.
- **Graceful degradation**: Local buffering keeps detections intact when links drop and syncs once connectivity recovers.

## Designing the Detection Pipeline

Our pipeline focused on keeping frame capture, inference, and alerting decoupled so a slow step wouldn't freeze the entire loop:

```python
def process_frame(frame, detector, confidence_threshold=0.8):
    detections = detector.infer(frame)
    return [d for d in detections if d.confidence >= confidence_threshold]
```

Keeping each stage narrow and observable made it far easier to diagnose false positives and tune thresholds during testing.

## From Hackathon Prototype to Filed Patent

Building Jatayu also pushed us to document the broader architecture cleanly, contributing to our filed Indian patent for an **Autonomous Disaster Management System** (`IN.202411097000A`).

## Key Takeaways

- Design around real-world failure modes (power, bandwidth, lighting) from day one.
- Measure end-to-end detection-to-alert time, not just model accuracy on a benchmark set.
- Small, well-instrumented systems are much easier to debug under hackathon pressure than over-engineered ones.
