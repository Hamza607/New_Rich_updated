import {
  IconCircleCheckFilled,
  IconCircleNumber0Filled,
} from "@tabler/icons-react";

interface StepperProps {
  steps: string[];
  currentStep: number;
  onStepChange: (step: number) => void;
}

const StepperComponent: React.FC<StepperProps> = ({
  steps,
  currentStep,
  // onStepChange,
}) => {
  return (
    <>
      <div className="stepper">
        {steps.map((_, index) => {
          return (
            <div
              key={index}
              className={`step ${index === currentStep ? "active" : ""} ${
                index < currentStep ? "completed" : ""
              }`}
              // onClick={() => onStepChange(index)}
            >
              {/* {step} */}
              {index < currentStep ? (
                <IconCircleCheckFilled size={16} color="white" />
              ) : (
                <IconCircleNumber0Filled />
              )}
            </div>
          );
        })}
      </div>
      {/* <Text size="xs" mt={4} c={"#989FA7"}>
        {currentStep + 1} of {steps.length}{" "}
      </Text> */}
    </>
  );
};

export default StepperComponent;
