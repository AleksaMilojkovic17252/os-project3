#!/usr/bin/env bash
for i in $(seq 1 60); do
  curl -s -X POST http://localhost:3000/readings \
    -H "Content-Type: application/json" \
    -d "{\"sensor_id\":\"sensor-1\",\"temperature\":$((RANDOM % 15 + 15)),\"humidity\":$((RANDOM % 40 + 30))}" \
    > /dev/null
  sleep 0.5
done
