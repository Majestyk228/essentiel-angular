import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [RouterOutlet, FormsModule, ReactiveFormsModule, HttpClientModule],
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
	title = 'labonneaffaire';
	message: string = "";
	liste: any;

	//constructor(private dataService: DataService) { }

	ngOnInit(): void {
	}

	ngOnDestroy(): void {
	}

}
