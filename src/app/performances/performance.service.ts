import { Injectable } from "@angular/core";
import { IPerformance, IPerformanceNoId } from "./IPerformance";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Observable, catchError, tap, throwError } from "rxjs";

@Injectable({providedIn: 'root'})
export class PerformanceService{
    private baseUrl = 'http://localhost:9090/performances';

    constructor(private httpClient: HttpClient){}

    //GET ALL PERFORMANCES
    getPerformances(): Observable<IPerformance[]>{//Gets an observable of type IPerformance[]. Can be accessed and subscribed to by other classes to access data. 
        return this.httpClient.get<IPerformance[]>(this.baseUrl)
        .pipe(tap(data => console.log('All performance data got: ' + JSON.stringify(data))),
        catchError(this.errorHandler));
    }

    //POST PERFORMANCE
    postPerformance(performance: IPerformanceNoId): void{
        this.httpClient.post<IPerformanceNoId>(this.baseUrl + '/post', performance).subscribe({
            next: data => console.log(data + " with ID " + performance.id + " posted.")
        }), catchError(this.errorHandler), location.reload();
    }

    //PUT PERFORMANCE
    putPerformance(Performance: IPerformance): void{
        this.httpClient.put<IPerformance>(this.baseUrl + '/put', Performance).subscribe({
            next: data => console.log(data + " with ID " + Performance.id + " put.")
        }), catchError(this.errorHandler);
    }

    //DELETE PERFORMANCE BY ID
    deletePerformances(id: number): void{
        this.httpClient.delete(this.baseUrl + '/delete/' + id).subscribe({
            next: data => console.log(data + " with ID " + id + " deleted.")
        }), catchError(this.errorHandler), location.reload();;
    }

    private errorHandler (error: HttpErrorResponse){
        let errorMessage = 'error';
        return throwError(() => errorMessage);
    }
}