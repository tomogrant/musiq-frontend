import { Component, Input } from "@angular/core";
import { PerformanceService } from "../performance.service";
import { PerformanceListComponent } from "../performance-list.component";


    @Component({
        selector: 'app-delete-performance',
        standalone: true,
        templateUrl: './delete-performance.component.html',
        styleUrls: ['./delete-performance.component.css']
    })

    export class DeletePerformanceComponent{
        @Input() performanceId: number = 0;

        constructor(private performanceService: PerformanceService, private performanceListComponent: PerformanceListComponent){}

        onClick(): void {
            this.performanceService.deletePerformances(this.performanceId);
        }
}