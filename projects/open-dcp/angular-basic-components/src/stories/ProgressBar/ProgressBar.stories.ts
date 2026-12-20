import { applicationConfig, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { ProgressBarComponent } from '../../lib/progressbar/progressbar.component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { provideAnimations } from '@angular/platform-browser/animations';


// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<ProgressBarComponent> = {
  title: 'Progres Bar',
  component: ProgressBarComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({ imports: [MatStepperModule, MatButtonModule] }),
    applicationConfig({ providers: [provideAnimations()] }),
  ],
  argTypes: {
  }
};

export default meta;
type Story = StoryObj<ProgressBarComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  render: (args, context) => ({
    template: `
      <odcp-progressbar class="progressbar" [stepper]="stepper">
      </odcp-progressbar>

      <mat-horizontal-stepper [linear]="true" labelPosition="bottom" #stepper>
        <mat-step>
          <ng-template matStepLabel>
            Step One
          </ng-template>
          <p>Content for step one.</p>
          <button mat-button matStepperNext>Next</button>
        </mat-step>

        <mat-step>
          <ng-template matStepLabel>
            Step Two
          </ng-template>
          <p>Content for step two.</p>
          <button mat-button matStepperPrevious>Previous</button>
          <button mat-button matStepperNext>Next</button>
        </mat-step>

        <mat-step>
          <ng-template matStepLabel>
            Step Three
          </ng-template>
          <p>Content for step three.</p>
          <button mat-button matStepperPrevious>Previous</button>
        </mat-step>
      </mat-horizontal-stepper>
    `
  }),
  args: {},
};
