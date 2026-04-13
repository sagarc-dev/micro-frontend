import React, { Suspense } from "react";

const Inbox = React.lazy(() => import("inbox/InboxApp"));
const Compose = React.lazy(() => import("compose/ComposeApp"));
const Contacts = React.lazy(() => import("contacts/ContactsApp"));
const Settings = React.lazy(() => import("settings/SettingsApp"));
const Dashboard = React.lazy(() => import("dashboard/DashboardApp"));

export default function App() {
  return (
    <div>
      <h1>Shell App</h1>

      <Suspense fallback={<div>Loading...</div>}>
        <Dashboard />
        <Inbox />
        <Compose />
        <Contacts />
        <Settings />
      </Suspense>
    </div>
  );
}