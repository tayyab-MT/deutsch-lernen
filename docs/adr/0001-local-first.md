# 0001 · Keep the learner workspace on the learner’s computer

Accepted in Round 6, reconstructed from Q54–56 and Q100–102.

A single learner needs durable progress without paid hosting. The Windows launcher starts a loopback Node server. SQLite owns learner state. Git owns educational content. Browser storage would tie recovery to a browser profile, and separate mutable JSON files would complicate coordinated updates.

This choice requires explicit backup, export, restore and compatibility tests. Copies on one computer do not protect against its loss. Mobile synchronisation is outside the pilot. See [architecture](../ARCHITECTURE.md).
