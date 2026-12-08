# Performance Testing Lab

## Project Overview

This project demonstrates practical load, stress, spike and endurance testing of the OWASP Juice Shop application in a local Docker environment.

## Tools and Technologies

- Docker
- OWASP Juice Shop
- Grafana k6
- Apache JMeter 5.6.3
- JavaScript
- Docker Stats

## Test Environment

- Operating System: Windows
- Target URL: http://127.0.0.1:8080
- HTTP Method: GET
- Endpoint: /
- Environment: Local Docker container
- Request interval: Approximately 1 second per virtual user

## Test Objectives

- Evaluate application response times.
- Measure throughput and error rates.
- Observe system behavior under increasing traffic.
- Evaluate sudden traffic increases.
- Assess application stability during sustained load.
- Monitor CPU and memory usage.

## Performance Acceptance Criteria

- p95 response time below 500 ms.
- HTTP error rate at or below 1%.
- Expected HTTP response status: 200 OK.

## Test Scenarios and Results

| Test | Max VUs | Duration | Requests | Average (ms) | p95 (ms) | p99 (ms) | RPS | Error |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| Smoke | 1 | 30s | 29 | 47.54 | 269.47 | N/A | 0.95 | 0% |
| Load | 20 | 2m | 1817 | 4.67 | 9.56 | 34.31 | 15.03 | 0% |
| Stress | 100 | 5m | 18727 | 6.94 | 9.94 | 42.56 | 62.41 | 0% |
| Spike | 100 | 2m | 4284 | 3.44 | 6.23 | 17.58 | 35.53 | 0% |
| Soak | 20 | 21m | 24499 | 4.36 | 7.77 | 15.97 | 19.43 | 0% |
| JMeter | 20 | 90s | 1471 | 11.64 | 19.00 | 224.00 | 16.68 | 0% |

## Overall Results

- Total test scenarios: 6
- Total HTTP requests: 50,827
- Failed requests: 0
- Overall success rate: 100%
- JMeter APDEX score: 0.997
- All measured performance acceptance criteria were satisfied.

## Test Evaluation

### Smoke Test

Verified basic application availability with one virtual user.

### Load Test

The application successfully handled the selected normal workload of 20 virtual users.

### Stress Test

The application handled up to 100 virtual users without HTTP failures. The breaking point was not reached within the tested workload.

### Spike Test

The virtual user count increased from 10 to 100 within five seconds. No HTTP failures were recorded.

### Soak Test

The application completed a 21-minute test without HTTP failures. This limited-duration test does not conclusively rule out memory leaks.

### JMeter Load Test

A total of 1,471 requests were completed successfully. The measured p95 response time was 19 ms, and the APDEX score was 0.997.

## Resource Monitoring

Docker Stats was used to observe CPU and memory utilization during performance testing. Resource monitoring screenshots are retained locally. Numerical resource utilization analysis is not included in this summary.

## Running the k6 Tests

- k6 run scripts/smoke-test.js
- k6 run scripts/load-test.js
- k6 run scripts/stress-test.js
- k6 run scripts/spike-test.js
- k6 run scripts/soak-test.js

## Running the JMeter Test

Run the following command using the installed JMeter executable:

`jmeter -n -t scripts/jmeter-load-test.jmx -l reports/jmeter-results.jtl -e -o reports/jmeter-html-report`

Use new output paths or empty output directories when repeating the test.

## Project Structure

- scripts/ — k6 JavaScript scripts and JMeter test plan
- reports/ — k6 TXT results, JMeter JTL results and HTML dashboard
- screenshots/ — Local test evidence excluded from Git version control
- README.md — Project documentation
- .gitignore — Git exclusion rules

## Limitations

The tests were conducted against a single GET endpoint in a local environment. Results do not represent full application performance or production capacity. The k6 and JMeter workload profiles are similar but not identical.

## Conclusion

All six performance tests satisfied the selected response-time and error-rate criteria. The tested endpoint demonstrated successful request handling under normal, increasing, sudden and sustained workloads.

## Disclaimer

All tests were conducted for educational purposes in a local, authorized laboratory environment.