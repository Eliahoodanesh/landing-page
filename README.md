# Lead Capture Landing Page

## Overview

A responsive landing page built with Next.js, TypeScript and Tailwind CSS.

The application allows users to submit contact information through a form. Submitted leads are validated on both the client and server side and stored in Airtable using the official Airtable SDK.

## Features

* Responsive UI
* Full name validation
* Email validation
* Required message field
* Client-side validation
* Server-side validation
* Airtable integration
* Success and error handling

## Installation

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env.local` file in the project root:

```env
AIRTABLE_ACCESS_TOKEN=your_access_token
AIRTABLE_BASE_ID=your_base_id
AIRTABLE_TABLE_NAME=your_table_name
```

## Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Technologies

* Next.js
* React
* TypeScript
* Tailwind CSS
* Airtable SDK
