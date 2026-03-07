import {Component, Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IPerformance, IPerformanceNoId } from './IPerformance';
import { PerformanceService } from './performance.service';
import { DeletePerformanceComponent } from './delete_performance_component/delete-performance.component';
import { IDj } from '../djs/IDj';
import { DjService } from '../djs/dj.service';
import {MatCheckboxModule} from '@angular/material/checkbox';

@Component({
standalone: true,
imports:[CommonModule, FormsModule, DeletePerformanceComponent, MatCheckboxModule],
templateUrl: './performance-list.component.html',
styleUrls: ['./performance-list.component.css']
})

export class PerformanceListComponent implements OnInit{
    pageTitle = 'Festivals';

    genres = ['Pop', 'Rock', 'Metal', 'Rap', 'Folk', 'Electronica', 'Dance', 'Soul', 'Jazz', 'Classical', 'Mixed'];

    defaultInputFieldColour = '#ed9fed';
    errorInputFieldColour = 'rosybrown';

    newPerformance: IPerformanceNoId = {name: 'New festival', genre: 'Pop', djIds: []};

    performances: IPerformance[] = [];
    filteredPerformances: IPerformance[] = [];

    djs: IDj[] = [];
    filteredDjs: IDj[] = [];

    errorMessage: string = 'Error encountered.';

    inputName: string = '';
    inputGenre: string = '';
    inputStrings: number[] = [];
    inputDjs: number[] = [];

    constructor(private performanceService: PerformanceService, private djService: DjService){}

    //List filter logic
    private _listFilter: string = '';
    get listFilter(): string{
        return this._listFilter;
    }

    set listFilter(filterString: string){
        this._listFilter = filterString;
        this.filteredPerformances = this.performFilter(filterString);//sets filteredPerformances array based on realtime input
    }

    //DJ list filter logic
    private _listFilterDjs: string = '';
    get listFilterDjs(): string{
        return this._listFilterDjs;
    }

    set listFilterDjs(filterString: string){
        this._listFilterDjs = filterString;
        this.filteredDjs = this.performFilterDjs(filterString);
    }

    ngOnInit(): void {
        this.displayPerformances(); 
    }

    checkBoxClicked(performanceId: number, djId: number): void {
        this.inputDjs = this.filteredPerformances[performanceId].djIds;

        if (this.inputDjs.includes(djId)){
            const index = this.inputDjs.indexOf(djId);
            this.inputDjs.splice(index, 1);
        }
        else{
            this.inputDjs.push(djId);
        }

        console.log(this.inputDjs);
    }

    setCheckBox(performanceId: number, djId: number): boolean {
        if (this.filteredPerformances[performanceId].djIds.includes(djId)){
            return true;
        }
        else{
            return false;
        }
    }

    getDjNames(performanceId: number): string[] {
    
        let djNames: string[] = [];

        this.filteredPerformances[performanceId].djIds.forEach((djId) => {
            this.djs.forEach((dj) => {
                if (dj.id == djId){
                    djNames.push(" " + dj.name); 
                }
            })
        }); 

        return djNames.sort();
    }

    displayPerformances(){
        this.performanceService.getPerformances().subscribe({
            next: receivedPerformances => {
                this.performances = receivedPerformances;
                this.filteredPerformances = this.performances;
                this.getDjs();
            },
            error: error => this.errorMessage = error
        });
    }

    getDjs(){
        this.djService.getDjs().subscribe({
            next: receivedDjs => {
                this.djs = receivedDjs;
                this.filteredDjs = this.djs;
            },
            error: error => this.errorMessage = error
        });
    }

    performFilter(input: string): IPerformance[]{
        input = input.toLocaleLowerCase();
        return this.performances.filter(
            (performance: IPerformance) => 
            performance.id.toString().includes(input) ||
            performance.name.toLocaleLowerCase().includes(input) ||
            performance.genre.toLocaleLowerCase().includes(input)
            );
    }

    performFilterDjs(input: string): IDj[]{
        input = input.toLocaleLowerCase();
        return this.djs.filter(
            (dj: IDj) => 
            dj.id.toString().includes(input) ||
            dj.name.toLocaleLowerCase().includes(input)
            );
    }

    setEditable(i: number): void{
        //Closes editing for other performances and sets this performance to editable.
        this.setEditModeFalse();
        this.filteredPerformances[i].editMode = true;

        //Sets data in input fields with two-way binding.
        this.inputName = this.filteredPerformances[i].name;
        this.inputGenre = this.filteredPerformances[i].genre;
        this.inputDjs = this.filteredPerformances[i].djIds;
    }

    submitEdit(i: number): void{
        //On submit edit, assigns performance values to input values.
        if (
            this.inputName != '' &&
            this.inputGenre != ''
)
            {

               this.filteredPerformances[i].name = this.inputName;
               this.filteredPerformances[i].genre = this.inputGenre;
               this.filteredPerformances[i].djIds = this.inputDjs;
       
               //Saves review in database then disables editing. 
               this.performanceService.putPerformance(this.filteredPerformances[i]);
               this.setEditModeFalse();
            }

       else {
           console.log('Invalid input.')
       };
    }

    setEditModeFalse(){
        this.filteredPerformances.forEach(performance => performance.editMode = false);
    }

    postPerformance(){
        this.performanceService.postPerformance(this.newPerformance);
    }
}