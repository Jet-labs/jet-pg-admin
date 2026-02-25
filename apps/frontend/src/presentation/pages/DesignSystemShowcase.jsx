import React from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/card';
import { Heading, Text, Code } from '../components/ui/typography';
import { Select } from '../components/ui/select';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';

const DesignSystemShowcase = () => {
  return (
    <div className="p-8 space-y-10 max-w-5xl mx-auto bg-surface-50 dark:bg-surface-900 min-h-screen">
      <div className="space-y-4">
        <Heading size="h1">Design System Showcase</Heading>
        <Text size="lg" muted>
          A collection of standardized UI components for the Jet Postgres Admin tool.
        </Text>
      </div>

      {/* Buttons */}
      <section className="space-y-4">
        <Heading size="h2">Buttons</Heading>
        <div className="flex flex-wrap gap-4">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="danger-soft">Danger Soft</Button>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon">🔔</Button>
          <Button loading>Loading</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      {/* Inputs */}
      <section className="space-y-4 max-w-md">
        <Heading size="h2">Form Controls</Heading>
        <div className="space-y-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input type="email" id="email" placeholder="Email" />
          </div>
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="disabled-input">Disabled Input</Label>
            <Input disabled type="text" id="disabled-input" placeholder="Disabled" />
          </div>
         <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="error-input">Error Input</Label>
            <Input error type="text" id="error-input" placeholder="Error State" />
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea placeholder="Type your message here." id="message" />
          </div>
           <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="select">Select</Label>
            <Select
              options={[
                { label: "Option 1", value: "1" },
                { label: "Option 2", value: "2" },
                { label: "Option 3", value: "3" },
              ]}
              placeholder="Select an option"
            />
          </div>
        </div>
      </section>

      {/* Badges */}
      <section className="space-y-4">
        <Heading size="h2">Badges</Heading>
        <div className="flex gap-2">
          <Badge variant="default">Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
        </div>
      </section>

      {/* Cards */}
      <section className="space-y-4">
        <Heading size="h2">Cards</Heading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card Description goes here.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Card content area. This is where the main content lives.</p>
            </CardContent>
            <CardFooter>
              <Button>Action</Button>
            </CardFooter>
          </Card>

          <Card className="glass">
             <CardHeader>
              <CardTitle>Glass Card</CardTitle>
              <CardDescription>Using the glass utility class.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>This card uses the backdrop-blur effect defined in global CSS.</p>
            </CardContent>
             <CardFooter>
              <Button variant="outline">Action</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

       {/* Typography */}
      <section className="space-y-4">
        <Heading size="h2">Typography</Heading>
        <Heading size="h1">Heading 1</Heading>
        <Heading size="h2">Heading 2</Heading>
        <Heading size="h3">Heading 3</Heading>
        <Heading size="h4">Heading 4</Heading>
        <Text>
          This is a default text paragraph. It uses <Code>Inter</Code> font family.
          The typography system ensures readability and hierarchy.
        </Text>
        <Text size="lg" weight="bold">Large Bold Text</Text>
        <Text size="sm" muted>Small Muted Text (Metadata)</Text>
      </section>
    </div>
  );
};

export default DesignSystemShowcase;
