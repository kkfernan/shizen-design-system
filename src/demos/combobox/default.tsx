"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

const teas = ["Sencha", "Genmaicha", "Hojicha", "Matcha", "Oolong", "Jasmine"];

export default function ComboboxDemo() {
  return (
    <Combobox items={teas}>
      <ComboboxInput
        label="Tea"
        placeholder="Search teas..."
        className="w-64"
      />
      <ComboboxContent>
        <ComboboxEmpty>No tea found.</ComboboxEmpty>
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
