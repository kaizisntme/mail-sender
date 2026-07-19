import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/modern-ui/tabs";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/modern-ui/table";
import { User, SquarePen, Eye } from "lucide-react";

export default function Editor({ data }: { data: CSVData | null }) {
  return (
    <Tabs defaultValue="users" className="w-full">
      <div className="flex justify-end">
        <TabsList className="w-full max-w-md bg-zinc-900 border border-zinc-700">
          {[
            { value: "users", icon: User },
            { value: "edit", icon: SquarePen },
            { value: "preview", icon: Eye },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="gap-2 text-zinc-400 data-[state=active]:bg-zinc-700 data-[state=active]:text-white"
            >
              <tab.icon className="h-4 w-4" />
              <span>
                {tab.value[0].toUpperCase() + tab.value.slice(1).toLowerCase()}
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent
        value="users"
        className="p-4 border rounded-md mt-2 bg-zinc-900 border-zinc-700"
      >
        <h3 className="text-lg font-medium">Users Table</h3>
        {!data && (
          <p className="mt-2 text-sm text-zinc-400">
            Select a data file to view its content.
          </p>
        )}
        {data && (
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <Table>
              <TableCaption>Extracted from {data?.filename}</TableCaption>
              <TableHeader className="sticky top-0 bg-zinc-900 z-10">
                <TableRow>
                  {data.headers.map((header, idx) => (
                    <TableHead key={idx} className="text-zinc-400">
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.rows.map((row, idx) => (
                  <TableRow key={idx}>
                    {row.map((cell, cidx) => (
                      <TableCell key={cidx}>{cell}</TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </TabsContent>

      <TabsContent
        value="edit"
        className="p-4 border rounded-md mt-2 bg-zinc-900 border-zinc-700"
      >
        <h3 className="text-lg font-medium">Password Settings</h3>
        <p className="text-sm text-muted-foreground mt-2">
          Update your password and security preferences.
        </p>
      </TabsContent>

      <TabsContent
        value="preview"
        className="p-4 border rounded-md mt-2 bg-zinc-900 border-zinc-700"
      >
        <h3 className="text-lg font-medium">General Settings</h3>
        <p className="text-sm text-muted-foreground mt-2">
          Configure application appearance and behavior.
        </p>
      </TabsContent>
    </Tabs>
  );
}
