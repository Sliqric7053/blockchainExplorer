import { of } from 'rxjs';
import { MatDialogRef } from '@angular/material/dialog';
import { BlocksService } from '../../blocks/blocks.service';
import { DialogComponent } from './dialog.component';

describe('DialogComponent', () => {
  it('reports the total transaction output in BTC, not satoshis', () => {
    const details = {
      details: {
        tx: [
          { out: [{ value: 100000000 }, { value: 1 }] },
          { out: [{ value: 25000000 }] }
        ]
      }
    };
    const service = {
      getHash: () => 'example-block',
      getBlockDetails: jest.fn(() => of(details))
    };
    const component = new DialogComponent(
      {} as MatDialogRef<DialogComponent>,
      (service as unknown) as BlocksService,
      null
    );

    component.ngOnInit();
    expect(service.getBlockDetails).toHaveBeenCalledWith('example-block');
    expect(component.blockTotalBtc).toBe(1.25000001);
  });
});
