"use client";

import * as React from "react";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";

const teas = ["Sencha", "Genmaicha", "Hojicha", "Matcha", "Oolong", "Jasmine"];

export default function ComboboxMultipleDemo() {
  const anchor = useComboboxAnchor();

  return (
    <Combobox multiple items={teas} defaultValue={["Sencha", "Hojicha"]}>
      <ComboboxChips
        ref={anchor}
        label="Tea shelf"
        hint="Pick everything you want to brew this week."
        className="w-72"
      >
        <ComboboxValue>
          {(values: string[]) => (
            <React.Fragment>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput
                placeholder={values.length ? "" : "Add teas..."}
              />
            </React.Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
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
