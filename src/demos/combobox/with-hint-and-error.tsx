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

export default function ComboboxHintErrorDemo() {
  return (
    <div className="flex w-64 flex-col gap-6">
      <Combobox items={teas}>
        <ComboboxInput
          label="Tea"
          hint="Start typing to filter the list."
          placeholder="Search teas..."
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
      <Combobox items={teas}>
        <ComboboxInput
          label="Tea"
          hint="Start typing to filter the list."
          error="Pick a tea to steep first."
          placeholder="Search teas..."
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
    </div>
  );
}
