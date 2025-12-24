"use client";

import React from "react";

export function AppLayout(props: {
  sidebar: React.ReactNode;
  header: React.ReactNode;
  content: React.ReactNode;
}) {
  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-100">
      <div className="h-full flex">
        {props.sidebar}
        <div className="flex-1 flex flex-col min-w-0">
          {props.header}
          <div className="flex-1 min-h-0">{props.content}</div>
        </div>
      </div>
    </div>
  );
}
