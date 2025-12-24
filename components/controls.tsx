"use client";

import React from "react";

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "ghost";
  }
) {
  const { className, variant = "primary", ...rest } = props;
  const base =
    "inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold transition border";
  const styles =
    variant === "primary"
      ? "bg-slate-100 text-slate-900 border-slate-200 hover:bg-white"
      : "bg-transparent text-slate-100 border-slate-700 hover:bg-slate-800/50";
  return (
    <button className={`${base} ${styles} ${className ?? ""}`} {...rest} />
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className, ...rest } = props;
  return (
    <input
      className={`w-full rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-500 ${
        className ?? ""
      }`}
      {...rest}
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const { className, ...rest } = props;
  return (
    <select
      className={`w-full rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-slate-500 ${
        className ?? ""
      }`}
      {...rest}
    />
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-xs font-semibold text-slate-300">{children}</div>;
}

export function CheckboxRow(props: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-100 cursor-pointer select-none">
      <input
        type="checkbox"
        className="h-4 w-4 accent-slate-200"
        checked={props.checked}
        onChange={(e) => props.onChange(e.target.checked)}
      />
      <span className="truncate">{props.label}</span>
    </label>
  );
}
