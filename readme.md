# Microservices

Quick reference for spinning this project up

---

## What this is

Two Express/TypeScript microservices simulating an IoT sensor pipeline:

- **Service A** (`:3000`) — ingests sensor readings into **PostgreSQL**, aggregates every 15s, publishes averages to **RabbitMQ**.
- **Service B** (`:3001` in Compose / `:3000` internally in K8s) — consumes aggregates from RabbitMQ, stores them in **MongoDB** via Mongoose, serves them back over HTTP.

RabbitMQ is the only connection between them.

Runs two ways: **Docker Compose** and **Kubernetes via minikube** .

---

## Prerequisites (one-time install)

```bash
sudo pacman -Syu
sudo pacman -S docker docker-compose docker-buildx kubectl minikube
sudo systemctl enable --now docker.service
sudo usermod -aG docker "$USER"
```

Load testing tool for the autoscaling demo:
```bash
sudo pacman -S oha
```

```bash
sudo pacman -S nodejs npm
```

API testing: [Hoppscotch desktop app](https://hoppscotch.io/download).

---

## Running with Docker Compose

```bash
cd ~/os-project3
docker compose up --build
```

Check everything's healthy:
```bash
docker compose ps
```
All 5 containers (`postgres-a`, `mongo`, `rabbitmq`, `service-a`, `service-b`) should show `Up (healthy)`.

**Endpoints:**
- Service A: `http://localhost:3000`
- Service B: `http://localhost:3001`
- RabbitMQ management UI: `http://localhost:15672`

**Stop it:**
```bash
docker compose down          # keeps data (named volumes survive)
docker compose down -v       # wipes Postgres/Mongo data too
```

**Seed test data:**
```bash
./scripts/seed.sh
```

---

## Running on Kubernetes

**1. Start the cluster**
```bash
minikube start --driver=docker --cpus=4 --memory=4096
minikube addons enable metrics-server
kubectl get nodes
kubectl top nodes
```

**2. Build images and load them into minikube** 
```bash
docker build -t service-a:latest service-a
docker build -t service-b:latest service-b
docker build -t postgres-a-custom:latest db/postgres-a

minikube image load service-a:latest
minikube image load service-b:latest
minikube image load postgres-a-custom:latest
```

**3. Deploy everything:**
```bash
kubectl apply -f k8s/
kubectl get pods -n iot-demo -w
```

**4. Get Service A's URL:**
```bash
minikube service service-a -n iot-demo --url
```

**5. Check the HPA can see metrics** (must show a real `%`, not `<unknown>`, or autoscaling won't trigger):
```bash
kubectl get hpa -n iot-demo
```

**6. Run the autoscaling demo:**
```bash
# terminal 2
watch -n 5 kubectl get hpa -n iot-demo
# terminal 3
watch -n 5 kubectl get pods -n iot-demo
# terminal 1
oha -z 3m -c 50 <service-a-url>/compute
```

---

## Shutting everything down

```bash
kubectl delete namespace iot-demo   # tears down all K8s resources
minikube stop                        # stops the cluster (fast to resume later)
docker compose down                  # stops Compose stack
```

---

## Endpoint reference

| Method | Path | Service |
|---|---|---|
| `POST` | `/readings` | A |
| `GET` | `/readings?sensor_id=X` | A |
| `GET` | `/compute` | A |
| `GET` | `/aggregates?sensor_id=X` | B |
| `GET` | `/health` | A B |

---
