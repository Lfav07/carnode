import { useState, useRef, useEffect, useCallback, useMemo, useId } from "react";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { searchStores } from "@/features/stores/api/storesApi";
import type { StoreResponse } from "@/features/stores/types";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

interface StoreAutocompleteProps {
  value: StoreResponse | null;
  onChange: (store: StoreResponse | null) => void;
  error?: string;
}

export function StoreAutocomplete({
  value,
  onChange,
  error,
}: StoreAutocompleteProps) {
  const [inputValue, setInputValue] = useState(value?.location.name ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const listboxId = `${uid}-listbox`;
  const inputId = `${uid}-input`;

  const debouncedSearch = useDebounce(inputValue, 300);

  const { data: stores } = useQuery({
    queryKey: ["stores", "user", "search", debouncedSearch],
    queryFn: () => searchStores(debouncedSearch),
    enabled: isOpen && debouncedSearch.length >= 2,
    staleTime: 30000,
  });

  const results = useMemo(() => stores ?? [], [stores]);

  const selectStore = useCallback(
    (store: StoreResponse) => {
      onChange(store);
      setInputValue(store.location.name);
      setIsOpen(false);
      setHighlightedIndex(-1);
    },
    [onChange],
  );

  const clearSelection = useCallback(() => {
    onChange(null);
    setInputValue("");
    inputRef.current?.focus();
  }, [onChange]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < results.length - 1 ? prev + 1 : 0,
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : results.length - 1,
        );
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0 && results[highlightedIndex]) {
          selectStore(results[highlightedIndex]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  }

  const showResults = isOpen && results.length > 0;
  const showEmpty =
    isOpen && debouncedSearch.length >= 2 && results.length === 0;

  return (
    <Field error={error} htmlFor={inputId}>
      <div ref={containerRef} className="relative">
        <Input
          ref={inputRef}
          id={inputId}
          type="text"
          role="combobox"
          aria-expanded={showResults}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            showResults && highlightedIndex >= 0
              ? `${uid}-option-${highlightedIndex}`
              : undefined
          }
          autoComplete="off"
          placeholder="Where do you want to pick up?"
          value={inputValue}
          invalid={!!error}
          leftIcon={<MapPin className="text-primary" />}
          rightSlot={
            value ? (
              <button
                type="button"
                onClick={clearSelection}
                aria-label="Clear selected store"
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : inputValue.length === 0 ? (
              <Search
                aria-hidden
                className="mr-2 h-4 w-4 text-muted-foreground/60"
              />
            ) : undefined
          }
          onChange={(e) => {
            setInputValue(e.target.value);
            if (value) onChange(null);
            setIsOpen(true);
            setHighlightedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
        />

        <AnimatePresence>
          {showResults && (
            <motion.ul
              id={listboxId}
              role="listbox"
              aria-label="Matching stores"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: EASE }}
              className="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-xl border border-border bg-popover p-1.5 shadow-raised"
            >
              {results.map((store, index) => (
                <li
                  key={store.id}
                  id={`${uid}-option-${index}`}
                  role="option"
                  aria-selected={highlightedIndex === index}
                  onMouseDown={() => selectStore(store)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                    highlightedIndex === index
                      ? "bg-primary/10 text-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">
                      {store.location.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {store.location.city}
                    </p>
                  </div>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showEmpty && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: EASE }}
              className="absolute z-50 mt-2 w-full rounded-xl border border-border bg-popover p-4 text-center text-sm text-muted-foreground shadow-raised"
            >
              No stores found
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Field>
  );
}
