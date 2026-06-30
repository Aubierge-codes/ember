import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private svc;
    constructor(svc: AnalyticsService);
    dashboard(): unknown;
    revenue(period: string): unknown;
}
