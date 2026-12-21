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

export default function ComboboxHintErrorDemo() {
  return (
    <div className="flex w-64 flex-col gap-6">
      <Combobox items={herbs}>
        <ComboboxInput
          label="Herb"
          hint="Start typing to filter the list."
          placeholder="Search herbs..."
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
      <Combobox items={herbs}>
        <ComboboxInput
          label="Herb"
          hint="Start typing to filter the list."
          error="Pick the herb you want to plant first."
          placeholder="Search herbs..."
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
    </div>
  );
}
