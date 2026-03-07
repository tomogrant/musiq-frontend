import { Component, OnInit } from "@angular/core";
import { IDj, IDjNoId } from "./IDj";
import { IPerformance } from "../performances/IPerformance";
import { DjService } from "./dj.service";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DeleteDjComponent } from "./delete_dj_component/delete-dj.component";
import { PerformanceService } from "../performances/performance.service";

@Component({
    standalone: true,
    imports:[CommonModule, FormsModule, DeleteDjComponent],
    templateUrl: './dj-list.component.html',
    styleUrls: ['./dj-list.component.css']
})

export class DjListComponent implements OnInit{
    pageTitle = 'Artists';

    genres = ['Pop', 'Rock', 'Metal', 'Rap', 'Folk', 'Electronica', 'Dance', 'Soul', 'Jazz', 'Classical', 'Mixed'];

    filePath = 'assets/images/pencil.png'

    defaultInputFieldColour = '#ed9fed';
    errorInputFieldColour = 'rosybrown';

    newDj: IDjNoId = {name: 'New artist', genre: 'Pop', performanceIds: []};

    performances: IPerformance[] = [];

    djs: IDj[] = [];
    filteredDjs: IDj[] = [];

    errorMessage: string = 'Error encountered.';

    inputName: string = '';
    inputGenre: string = '';

    constructor(private djService: DjService, private performanceService: PerformanceService){}

    //List filter logic
    private _listFilter: string = '';
    get listFilter(): string{
        return this._listFilter;
    }
    set listFilter(filterString: string){
        this._listFilter = filterString;
        this.filteredDjs = this.performFilter(filterString);//sets filteredDjs array based on realtime input
    }

    ngOnInit(): void {
        this.getPerformances();
        this.displayDjs();
    }

    displayDjs(){
        this.djService.getDjs().subscribe({
            next: receivedDjs => {
                this.djs = receivedDjs;
                this.filteredDjs = this.djs;
            },
            error: error => this.errorMessage = error
        });
    }

    getPerformances(){
        this.performanceService.getPerformances().subscribe({
            next: receivedPerformances => {
                this.performances = receivedPerformances;
            },
            error: error => this.errorMessage = error
        });
    }

    performFilter(input: string): IDj[]{
        input = input.toLocaleLowerCase();
        return this.djs.filter(
            (dj: IDj) => 
            dj.id.toString().includes(input) ||
            dj.name.toLocaleLowerCase().includes(input) ||
            dj.genre.toLocaleLowerCase().includes(input)
        );
    }

    getPerformanceNames(djId: number): string[] {

        let performanceNames: string[] = [];

        this.filteredDjs[djId].performanceIds.forEach((performanceId) => {
            this.performances.forEach((performance) => {
                if (performance.id == performanceId){
                    performanceNames.push(" " + performance.name); 
                }
            })
        }); 
        return performanceNames;
    }

    onPerformanceClicked(data: number): void{
        console.log(data + " sent to onPerformanceClicked");
    }

    setEditable(i: number): void{
        //Closes editing for other performances and sets this performance to editable.
        this.setEditModeFalse();
        this.filteredDjs[i].editMode = true;

        //Sets data in input fields with two-way binding.
        this.inputName = this.filteredDjs[i].name;
        this.inputGenre = this.filteredDjs[i].genre;
    }

    submitEdit(i: number): void{
        //On submit edit, assigns performance values to input values.
        if (
            this.inputName != '' &&
            this.inputGenre != ''){

               this.filteredDjs[i].name = this.inputName;
               this.filteredDjs[i].genre = this.inputGenre;
       
               //Saves review in database then disables editing. 
               this.djService.putDj(this.filteredDjs[i]);
               this.setEditModeFalse();
            }
       else {
           console.log('Invalid input.')
       };
    }

    setEditModeFalse(){
        this.filteredDjs.forEach(dj => dj.editMode = false);
    }

    postDj(){
        this.djService.postDj(this.newDj);
    }
}