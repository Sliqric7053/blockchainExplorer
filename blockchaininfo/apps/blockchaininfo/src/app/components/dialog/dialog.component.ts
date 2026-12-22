import { Component, OnInit, Optional, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { BlockDetailsResults } from '@blockchaininfo/api-interfaces';

import { Observable } from 'rxjs';

import { BlocksService } from '../../blocks/blocks.service';

@Component({
  selector: 'blockchaininfo-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss']
})
export class DialogComponent implements OnInit {
  dataSource$: Observable<BlockDetailsResults>;
  block: BlockDetailsResults;
  hash: string;
  blockTotalBtc = 0;

  constructor(
    public dialogRef: MatDialogRef<DialogComponent>,
    private blockService: BlocksService,
    /* prevent error if no data is passed */
    @Optional() @Inject(MAT_DIALOG_DATA) public data
  ) {}

  ngOnInit() {
    this.hash = this.blockService.getHash();
    this.dataSource$ = this.blockService.getBlockDetails(this.hash);
    this.processDetails();
  }

  closeDialog() {
    this.dialogRef.close();
  }

  processDetails() {
    this.dataSource$.subscribe(details => {
      this.block = details;
      const satoshis = details.details.tx.reduce(
        (total, transaction) =>
          total + transaction.out.reduce((sum, output) => sum + output.value, 0),
        0
      );
      this.blockTotalBtc = satoshis / 100000000;
    });
  }
}
