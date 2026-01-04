"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PlatformSelect({
  onChange,
}: {
  onChange: (value: string) => void;
}) {
  return (
    <Select defaultValue="linkedin" onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select Platform" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="linkedin">LinkedIn</SelectItem>
        <SelectItem value="x">X (Twitter)</SelectItem>
      </SelectContent>
    </Select>
  );
}