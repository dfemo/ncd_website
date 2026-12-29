import Form from "next/form";
import { Arrow } from "./ui";

/** Plain GET form to the branches page, so it also works before JavaScript loads. */
export function BranchFinder({ names, defaultValue }: { names: string[]; defaultValue?: string }) {
  return (
    <Form action="/about/branches" role="search" className="flex gap-1.5">
      <label className="flex min-w-0 flex-1 items-center border-2 border-gold bg-white focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-gold">
        <span className="sr-only">Branch or town</span>
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden className="ml-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M11 20.5S4 13.6 4 8.6a7 7 0 0114 0c0 5-7 11.9-7 11.9z" />
          <circle cx="11" cy="8.6" r="2.4" />
        </svg>
        <input
          name="q"
          list="branch-names"
          defaultValue={defaultValue}
          placeholder="Branch or town"
          autoComplete="off"
          className="h-13 min-w-0 flex-1 bg-transparent px-3.5 placeholder:text-muted focus-visible:outline-none"
        />
      </label>
      <datalist id="branch-names">{names.map((n) => <option key={n} value={n} />)}</datalist>
      <button type="submit" aria-label="Search branches" className="grid w-14 shrink-0 place-items-center bg-gold text-ink transition-colors hover:bg-[#c79233]">
        <Arrow />
      </button>
    </Form>
  );
}
