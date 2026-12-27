import { Component, OnInit, inject } from '@angular/core';

import { PersonModelService } from './pattern/services/personModel.service';
import { IPerson } from './pattern/entities/iPerson';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    providers: [PersonModelService]
})
export class AppComponent implements OnInit {
    private _personModelService = inject(PersonModelService);

    public title = 'Memento pattern';

    public originalModel!: string;
    public modifiedModel!: string;
    public restoredModel!: string;

    public ngOnInit(): void {
        //Create new person
        const myModel: IPerson = {
            id: '1',
            name: 'test',
            country: {
                id: 1,
                name: 'spain',
                code: 'ES'
            },
            birthDate: new Date()
        };

        //Store the person in model service
        this._personModelService.setModel(myModel);
        this.originalModel = this._personModelService.toString();

        //Make backup/memento
        this._personModelService.makeModelBackup();

        //Change values
        myModel.id = '2';
        myModel.name = 'modified';
        myModel.country = null;
        myModel.birthDate.setDate(myModel.birthDate.getDate() - 1);
        this.modifiedModel = this._personModelService.toString();

        //Restore memento
        this._personModelService.restoreModelBackup();
        this.restoredModel = this._personModelService.toString();
    }
}
