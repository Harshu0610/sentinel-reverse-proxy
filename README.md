Sentinel Reverse Proxy:

Sentinel is a high-performance, dynamic reverse proxy built for modern microservices architecture.

Traditional reverse proxies depend on static configuration files. Every time you want to change a route, you must restart the server, which can cause downtime and operational risk. Sentinel solves this problem by allowing routing changes in real time without restarting the system.

It acts as a centralized gateway that intelligently manages service traffic while giving administrators full control through a real-time monitoring dashboard.

Why This Project Was Built?

In production systems, downtime is expensive. Static configurations slow down deployment cycles and reduce flexibility.

Sentinel was designed to:

* Eliminate downtime caused by configuration changes
* Support real-time route updates
* Maintain high performance under heavy traffic
* Provide visibility into system behavior

The goal was to build infrastructure that is dynamic, fast, and reliable.

Core Features:

Dynamic Routing
Administrators can add, update, or remove service routes instantly using the web dashboard. All changes take effect immediately without restarting the gateway.

Intelligent Caching Using Redis
Sentinel follows a Cache-Aside pattern.
When a request arrives:

1. The gateway checks Redis first for the route.
2. If found, it forwards the request immediately.
3. If not found, it retrieves the route from MongoDB.
4. The result is then stored in Redis for future requests.

This ensures that routing lookups are extremely fast while maintaining data consistency.

Persistent Storage Using MongoDB
All routing configurations are stored in MongoDB. This guarantees that configurations survive system reboots, container restarts, and deployments.

Monitoring Dashboard
A React-based administrative dashboard provides:

* A clear view of active routes
* Real-time system monitoring
* Configuration management
* A structured interface for administrators

Containerized Architecture
The entire system is fully Dockerized. This ensures:

* Consistent deployment across environments
* Easy scaling
* Isolation of services
* Simplified development and testing workflows


System Architecture:

The application is divided into separate services that communicate over a virtual Docker network:

Gateway (Port 9500)
Handles all incoming traffic and forwards requests to the appropriate service.

Dashboard (Port 9000)
Provides the administrative interface for managing routes and monitoring the system.

API Backend (Port 5000)
Acts as the control plane. Manages routing logic and synchronizes data between Redis and MongoDB.

Redis (Port 6379)
Acts as the in-memory caching layer for ultra-fast routing lookups.

MongoDB (Port 27017)
Stores routing configurations permanently.


Technical Setup:

Prerequisites:

* Docker and Docker Compose installed
* A MongoDB connection string (local or Atlas)

Setup Instructions

1. Clone the repository
   git clone [https://github.com/Harshu0610/sentinel-reverse-proxy.git](https://github.com/Harshu0610/sentinel-reverse-proxy.git)

2. Navigate into the project directory
   cd sentinel-reverse-proxy

3. Start the containers
   docker-compose up --build

After the containers start:

* The dashboard will be available at [http://localhost:9000](http://localhost:9000)
* The proxy gateway will be available at [http://localhost:9500](http://localhost:9500)
