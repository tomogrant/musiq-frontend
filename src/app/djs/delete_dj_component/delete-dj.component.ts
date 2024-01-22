import { Component, Input } from "@angular/core";
import { DjService } from "../dj.service";
import { DjListComponent } from "../dj-list.component";


    @Component({
        selector: 'app-delete-dj',
        standalone: true,
        templateUrl: './delete-dj.component.html',
        styleUrls: ['./delete-dj.component.css']
    })

    export class DeleteDjComponent{
        @Input() djId: number = 0;

        constructor(private djService: DjService, private djListComponent: DjListComponent){}

        onClick(): void {
            this.djService.deleteDj(this.djId);
        }
}