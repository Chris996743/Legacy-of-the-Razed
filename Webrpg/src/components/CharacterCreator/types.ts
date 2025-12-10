

interface StepProps<T> {
    data: T;
    updateData: (updates: Partial<T>) => void;
}

export type WizardStepProps = StepProps<any>;
