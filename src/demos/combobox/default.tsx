"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const herbs = ["Basil", "Chives", "Mint", "Parsley", "Rosemary", "Thyme"];

export default function ComboboxDemo() {
  return (
    <Combobox items={herbs}>
      <ComboboxInput
        label="Herb"
        placeholder="Search herbs..."
        className="w-64"
      />
      <ComboboxContent>
        <ComboboxEmpty>No herb found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
