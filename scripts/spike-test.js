import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '10s', target: 10 },
        { duration: '30s', target: 10 },
        { duration: '5s', target: 100 },
        { duration: '30s', target: 100 },
        { duration: '5s', target: 10 },
        { duration: '30s', target: 10 },
        { duration: '10s', target: 0 },
    ],

    summaryTrendStats: [
        'avg', 'min', 'med', 'max',
        'p(90)', 'p(95)', 'p(99)'
    ],

    thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<=0.01'],
        checks: ['rate==1'],
    },
};

export default function () {
    const response = http.get('http://127.0.0.1:8080');

    check(response, {
        'Status code is 200': (r) => r.status === 200,
    });

    sleep(1);
}