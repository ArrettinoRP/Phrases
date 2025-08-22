// src/ui/button/Button.light.stories.tsx

import { Button } from "../Button";
import { BUTTON_SIZES, BUTTON_VARIANTS } from "../Button.variants";
import { Plus, Settings } from "lucide-react";

type Variant = (typeof BUTTON_VARIANTS)[number];
type Size = (typeof BUTTON_SIZES)[number];

export const VariantGrid = ({ variant }: { variant: Variant }) => {
  const sizesRow: Exclude<Size, "icon">[] = ["sm", "md", "lg"];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {sizesRow.map((size) => (
          <Button
            key={`${variant}-${size}`}
            variant={variant}
            size={size}
            text={`${variant}-${size}`}
          />
        ))}
        <Button
          variant={variant}
          size="icon"
          aria-label={`${variant} settings`}
          icon={<Settings className="h-4 w-4" />}
        />

        <Button
          variant={variant}
          size="icon"
          loading
          aria-label={`${variant} settings`}
          icon={<Settings className="h-4 w-4" />}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant={variant}
          leftIcon={<Plus className="h-4 w-4" />}
          text="Left icon"
        />

        <Button
          variant={variant}
          rightIcon={<Plus className="h-4 w-4" />}
          text="Right icon"
        />

        <Button variant={variant} disabled text="Disabled" />
        <Button variant={variant} loading text="Loading" />
      </div>
      <div className="w-full">
        <div>
          <Button variant={variant} fullWidth text="Full width" />
        </div>
      </div>
    </div>
  );
};
