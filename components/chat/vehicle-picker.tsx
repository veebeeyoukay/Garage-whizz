"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Car } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  MAKES,
  Vehicle,
  makeDisplay,
  makeId,
} from "@/lib/vehicles";
import { cn } from "@/lib/utils";

type Props = {
  vehicle: Vehicle;
  onChange: (v: Vehicle) => void;
};

export function VehiclePicker({ vehicle, onChange }: Props) {
  const [open, setOpen] = React.useState(false);
  const [make, setMake] = React.useState(vehicle.make);
  const [model, setModel] = React.useState(vehicle.model);
  const [year, setYear] = React.useState<number>(vehicle.year);
  const [trim, setTrim] = React.useState(vehicle.trim);

  const makeData = MAKES.find((m) => m.name === make) ?? MAKES[0];
  const modelData =
    makeData.models.find((m) => m.name === model) ?? makeData.models[0];

  React.useEffect(() => {
    if (!makeData.models.find((m) => m.name === model)) {
      setModel(makeData.models[0].name);
    }
  }, [make]); // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    if (!modelData.years.includes(year)) setYear(modelData.years[0]);
    if (!modelData.trims.includes(trim)) setTrim(modelData.trims[0]);
  }, [model]); // eslint-disable-line react-hooks/exhaustive-deps

  function save() {
    const draft = { make, model, year, trim };
    const v: Vehicle = {
      ...draft,
      id: makeId(draft),
      display: makeDisplay(draft),
    };
    onChange(v);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          className="group w-full text-left rounded-lg border border-white/[0.06] bg-white/[0.015] p-3.5 transition-all duration-300 ease-confident hover:bg-white/[0.04] hover:border-white/[0.12]"
          aria-label="Change vehicle"
        >
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <Car className="h-3 w-3" strokeWidth={1.5} />
              Active vehicle
            </div>
            <ChevronsUpDown
              className="h-3.5 w-3.5 text-muted-foreground/60 group-hover:text-foreground/80 transition-colors"
              strokeWidth={1.5}
            />
          </div>
          <div className="text-sm font-medium tracking-tight leading-snug text-foreground">
            {vehicle.display}
          </div>
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose your vehicle</DialogTitle>
          <DialogDescription>
            Answers will be tuned to this exact build.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Selector
            label="Make"
            value={make}
            options={MAKES.map((m) => m.name)}
            onChange={setMake}
          />
          <Selector
            label="Model"
            value={model}
            options={makeData.models.map((m) => m.name)}
            onChange={setModel}
          />
          <Selector
            label="Year"
            value={String(year)}
            options={modelData.years.map(String)}
            onChange={(v) => setYear(Number(v))}
          />
          <Selector
            label="Trim"
            value={trim}
            options={modelData.trims}
            onChange={setTrim}
          />
        </div>
        <DialogFooter className="gap-2 mt-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="default" onClick={save}>
            Save vehicle
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Selector({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center justify-between rounded-md border border-white/[0.08] bg-white/[0.02] px-3 h-10 text-sm text-foreground hover:bg-white/[0.04] hover:border-white/[0.16] transition-all duration-300 ease-confident">
            <span className="truncate">{value}</span>
            <ChevronsUpDown
              className="h-3.5 w-3.5 text-muted-foreground"
              strokeWidth={1.5}
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-[14rem] max-h-72 overflow-y-auto scrollbar-quiet">
          {options.map((opt) => (
            <DropdownMenuItem
              key={opt}
              onClick={() => onChange(opt)}
              className="flex items-center justify-between"
            >
              <span>{opt}</span>
              <Check
                className={cn(
                  "h-3.5 w-3.5 text-[#4A5D4F]",
                  opt === value ? "opacity-100" : "opacity-0",
                )}
                strokeWidth={2}
              />
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
