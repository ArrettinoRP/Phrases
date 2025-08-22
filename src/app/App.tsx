import { Button } from "@ui/button/Button";

export const App = () => {
  return (
    <div>
      <Button variant="danger">Delete</Button>
      <Button variant="outline" size="sm">
        Small
      </Button>
      <Button>Save</Button>
      <Button variant="secondary">Cancel</Button>
    </div>
  );
};
