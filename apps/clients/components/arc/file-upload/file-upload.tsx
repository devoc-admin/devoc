"use client";

import {
  FileArchive,
  File as FileIcon,
  FileImage,
  FileText,
  RotateCw,
  UploadCloud,
  X,
} from "lucide-react";
import type {
  HTMLMotionProps,
  MotionProps,
  MotionValue,
  TargetAndTransition,
  Transition,
} from "motion/react";
import {
  AnimatePresence,
  animate,
  motion,
  useIsPresent,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import type { ChangeEvent, DragEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";
import { motionTokens } from "../lib/motion-tokens";
import styles from "./file-upload.module.css";

export type FileUploadItem = { id: string; file: File; error?: string };

export interface FileUploadProps {
  accept?: string;
  browseLabel?: string;
  description?: string;
  disabled?: boolean;
  label?: string;
  maxSize?: number;
  multiple?: boolean;
  onChange?: (files: FileUploadItem[]) => void;
  /** Uploads each accepted file. Report progress from 0 to 100, resolve when done, or reject to mark the file as failed. Removing a file aborts its signal. */
  onUpload?: (
    file: File,
    options: { onProgress: (percent: number) => void; signal: AbortSignal }
  ) => Promise<void>;
  value?: FileUploadItem[];
}

type Upload = { status: "uploading" | "done" | "failed"; progress: number };

const enter: Transition = {
  duration: motionTokens.duration.standard,
  ease: [...motionTokens.ease.enter],
};
const exitFast: Transition = {
  duration: motionTokens.duration.fast,
  ease: [...motionTokens.ease.standard],
};
const instant: Transition = { duration: 0 };
const textIn: TargetAndTransition = {
  opacity: 0,
  y: "0.3em",
  filter: `blur(${motionTokens.blur.soft}px)`,
};
const textOut: TargetAndTransition = {
  opacity: 0,
  y: "-0.3em",
  filter: `blur(${motionTokens.blur.subtle}px)`,
  transition: exitFast,
};
const iconIn: TargetAndTransition = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${motionTokens.blur.subtle}px)`,
};
const shown: TargetAndTransition = {
  opacity: 1,
  y: "0em",
  scale: 1,
  filter: "blur(0px)",
};
const fadeOut: TargetAndTransition = {
  opacity: 0,
  transition: { duration: motionTokens.duration.instant },
};

function FileTypeIcon({ file }: { file: File }) {
  const props = { size: 16, strokeWidth: 1.8, "aria-hidden": true } as const;
  if (file.type.startsWith("image/")) return <FileImage {...props} />;
  if (file.type.startsWith("text/")) return <FileText {...props} />;
  if (file.type.includes("zip") || file.name.endsWith(".gz"))
    return <FileArchive {...props} />;
  return <FileIcon {...props} />;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  const mb = bytes / (1024 * 1024);
  const rounded = mb >= 10 ? Math.round(mb) : Number(mb.toFixed(1));
  return `${String(rounded).replace(".", ",")} Mo`;
}

/** Text crossfade used by every swapping label, with a reduced-motion twin. */
const textSwap: MotionProps = {
  initial: textIn,
  animate: shown,
  exit: textOut,
  transition: enter,
};
const textSwapReduced: MotionProps = {
  initial: { opacity: 0 },
  animate: shown,
  exit: fadeOut,
  transition: instant,
};

const plural = (count: number, one: string, many: string) =>
  count > 1 ? many : one;

function matchesAcceptType(file: File, type: string) {
  if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type);
  if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1));
  return file.type === type;
}

function parseAccept(accept?: string) {
  return (
    accept
      ?.split(",")
      .map((type) => type.trim().toLowerCase())
      .filter(Boolean) ?? []
  );
}

function validateFile(
  file: File,
  acceptedTypes: string[],
  maxSize?: number
): string | undefined {
  const typeOk =
    acceptedTypes.length === 0 ||
    acceptedTypes.some((type) => matchesAcceptType(file, type));
  if (!typeOk) return "Ce type de fichier n’est pas accepté.";
  if (maxSize && file.size > maxSize)
    return `Le fichier dépasse ${formatSize(maxSize)}.`;
  return undefined;
}

function describeAdded(validCount: number, invalidCount: number) {
  const added = `${validCount} ${plural(validCount, "fichier ajouté", "fichiers ajoutés")}.`;
  const attention = `${invalidCount} ${plural(invalidCount, "fichier à vérifier", "fichiers à vérifier")}.`;
  if (!invalidCount) return added;
  if (!validCount) return attention;
  return `${added} ${attention}`;
}

const STATUS_LABEL = {
  done: "Envoyé",
  failed: "Échec de l’envoi",
} as const;

/** Outgoing copies are hidden from assistive tech while they fade, so live text reads only the current message. */
function Swap(props: HTMLMotionProps<"span">) {
  const present = useIsPresent();
  return (
    <motion.span
      {...props}
      aria-hidden={present ? props["aria-hidden"] : true}
    />
  );
}

/** Uploading / Uploaded / Upload failed, with the live percentage while uploading. */
function StatusLabel({
  status,
  percent,
  swap,
}: {
  status: Upload["status"];
  percent: MotionValue<string>;
  swap: MotionProps;
}) {
  return (
    <>
      <span aria-hidden="true" className={styles.dot}>
        ·
      </span>
      <span className={styles.phase}>
        <AnimatePresence initial={false} mode="popLayout">
          <Swap
            className={
              status === "failed"
                ? `${styles.phaseText} ${styles.error}`
                : styles.phaseText
            }
            key={status}
            {...swap}
          >
            {status === "uploading" ? (
              <>
                Envoi{" "}
                <motion.span className={styles.percent}>{percent}</motion.span>
              </>
            ) : (
              STATUS_LABEL[status]
            )}
          </Swap>
        </AnimatePresence>
      </span>
    </>
  );
}

/** The bar fills on a spring, then folds away once the file lands. */
function ProgressBar({
  visible,
  x,
  reduce,
}: {
  visible: boolean;
  x: MotionValue<string>;
  reduce: boolean | null;
}) {
  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.span
          animate={{ height: "auto", opacity: 1 }}
          className={styles.barFrame}
          exit={
            reduce
              ? fadeOut
              : {
                  height: 0,
                  opacity: 0,
                  transition: {
                    height: { ...motionTokens.spring.smooth, delay: 0.24 },
                    opacity: { ...exitFast, delay: 0.24 },
                  },
                }
          }
          initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          key="bar"
          transition={
            reduce
              ? instant
              : { height: motionTokens.spring.smooth, opacity: enter }
          }
        >
          <span className={styles.bar}>
            <motion.span className={styles.barFill} style={{ x }} />
          </span>
        </motion.span>
      )}
    </AnimatePresence>
  );
}

/** A check mark once the file is ready or uploaded; a retry button when it failed. */
function StatusIcon({
  phase,
  fileName,
  reduce,
  onRetry,
}: {
  phase: string;
  fileName: string;
  reduce: boolean | null;
  onRetry: () => void;
}) {
  return (
    <span className={styles.statusSlot}>
      <AnimatePresence initial={false} mode="popLayout">
        {(phase === "ready" || phase === "done") && (
          <motion.span
            animate={{ opacity: 1, scale: 1 }}
            className={styles.ready}
            exit={fadeOut}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
            key="ready"
            transition={reduce ? instant : motionTokens.spring.snappy}
          >
            <svg
              aria-hidden="true"
              fill="none"
              height={14}
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              viewBox="0 0 24 24"
              width={14}
            >
              <motion.path
                animate={{ pathLength: 1 }}
                d="M4 12.5l5 5L20 6.5"
                initial={reduce ? false : { pathLength: 0 }}
                transition={{ ...enter, delay: 0.08 }}
              />
            </svg>
            <span className={styles.srOnly}>
              {phase === "done" ? "Envoyé" : "Prêt"}
            </span>
          </motion.span>
        )}
        {/* The wrapper carries the entrance, so the button's own press scale never competes with it. */}
        {phase === "failed" && (
          <motion.span
            animate={shown}
            className={styles.retrySlot}
            exit={reduce ? fadeOut : { ...iconIn, transition: exitFast }}
            initial={reduce ? { opacity: 0 } : iconIn}
            key="retry"
            transition={reduce ? instant : motionTokens.spring.snappy}
          >
            <button
              aria-label={`Réessayer ${fileName}`}
              className={styles.retry}
              onClick={onRetry}
              type="button"
            >
              <RotateCw aria-hidden="true" size={14} strokeWidth={1.8} />
            </button>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

function FileRow({
  item,
  upload,
  reduce,
  onRemove,
  onRetry,
  removeRef,
}: {
  item: FileUploadItem;
  upload?: Upload;
  reduce: boolean | null;
  onRemove: () => void;
  onRetry: () => void;
  removeRef: (node: HTMLButtonElement | null) => void;
}) {
  const status = upload?.status;
  // A finished upload keeps its bar until the spring reaches the end, so 100% is seen before the label turns to Uploaded.
  const [filled, setFilled] = useState(status !== "uploading");
  const [seen, setSeen] = useState(status);
  if (seen !== status) {
    setSeen(status);
    if (status === "uploading") setFilled(false);
  }
  const shownStatus =
    status === "done" && !filled && !reduce ? "uploading" : status;
  const phase = item.error ? "invalid" : (shownStatus ?? "ready");
  // One spring drives the bar and the counted percentage, so both always agree.
  const progress = useMotionValue(upload?.progress ?? 0);
  // The fill slides in from the left instead of scaling, so its rounded end keeps its shape at every value.
  const x = useTransform(
    progress,
    (latest) => `${Math.min(Math.max(latest, 0), 100) - 100}%`
  );
  const percent = useTransform(
    progress,
    (latest) => `${Math.round(Math.min(Math.max(latest, 0), 100))}%`
  );
  const target = status === "done" ? 100 : (upload?.progress ?? 0);
  useEffect(() => {
    // Every upload starts from an empty bar, even a retry that failed halfway.
    if (reduce || (status === "uploading" && target === 0)) {
      progress.jump(target);
      return;
    }
    const controls = animate(progress, target, {
      ...motionTokens.spring.smooth,
      onComplete: status === "done" ? () => setFilled(true) : undefined,
    });
    return () => controls.stop();
  }, [status, target, progress, reduce]);
  // The label turns as soon as the count reads 100%, without waiting out the spring's last fraction of a pixel.
  useMotionValueEvent(progress, "change", (latest) => {
    if (status === "done" && latest >= 99.5) setFilled(true);
  });
  const swap = reduce ? textSwapReduced : textSwap;
  return (
    <div className={styles.fileItem}>
      <span className={styles.fileIcon}>
        <FileTypeIcon file={item.file} />
      </span>
      <span className={styles.fileCopy}>
        <strong title={item.file.name}>{item.file.name}</strong>
        <span className={styles.meta}>
          {formatSize(item.file.size)}
          {shownStatus ? (
            <StatusLabel percent={percent} status={shownStatus} swap={swap} />
          ) : null}
        </span>
        {item.error && <span className={styles.error}>{item.error}</span>}
        <ProgressBar
          reduce={reduce}
          visible={shownStatus === "uploading"}
          x={x}
        />
      </span>
      <StatusIcon
        fileName={item.file.name}
        onRetry={onRetry}
        phase={phase}
        reduce={reduce}
      />
      <button
        aria-label={`Retirer ${item.file.name}`}
        className={styles.remove}
        onClick={onRemove}
        ref={removeRef}
        type="button"
      >
        <X aria-hidden="true" size={15} />
      </button>
    </div>
  );
}

/** Tracks whether files hover over the dropzone. A depth counter ignores the enter/leave pairs fired by its children. */
function useFileDrop(disabled: boolean, onFiles: (files: FileList) => void) {
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);

  const dropzoneHandlers = {
    onDragEnter(event: DragEvent<HTMLButtonElement>) {
      event.preventDefault();
      if (disabled) return;
      dragDepth.current += 1;
      setDragging(true);
    },
    onDragLeave(event: DragEvent<HTMLButtonElement>) {
      event.preventDefault();
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) setDragging(false);
    },
    onDragOver(event: DragEvent<HTMLButtonElement>) {
      event.preventDefault();
    },
    onDrop(event: DragEvent<HTMLButtonElement>) {
      event.preventDefault();
      dragDepth.current = 0;
      setDragging(false);
      if (!disabled && event.dataTransfer.files.length)
        onFiles(event.dataTransfer.files);
    },
  };

  return { dragging, dropzoneHandlers };
}

/** Runs `onUpload` per file with its own AbortController and tracks each file's progress. */
function useUploads(
  onUpload: FileUploadProps["onUpload"],
  announce: (message: string) => void
) {
  const [uploads, setUploads] = useState<Record<string, Upload>>({});
  const controllers = useRef(new Map<string, AbortController>());

  useEffect(() => {
    const active = controllers.current;
    return () => {
      for (const controller of active.values()) controller.abort();
    };
  }, []);

  function cancelUpload(id: string) {
    controllers.current.get(id)?.abort();
    controllers.current.delete(id);
  }

  function cancelAll() {
    for (const controller of controllers.current.values()) controller.abort();
  }

  function startUpload(item: FileUploadItem) {
    if (!onUpload) return;
    cancelUpload(item.id);
    const controller = new AbortController();
    controllers.current.set(item.id, controller);
    const set = (next: (current?: Upload) => Upload) =>
      setUploads((current) => ({
        ...current,
        [item.id]: next(current[item.id]),
      }));
    set(() => ({ status: "uploading", progress: 0 }));
    onUpload(item.file, {
      signal: controller.signal,
      onProgress: (percent) => {
        if (controller.signal.aborted) return;
        set((current) => ({
          status: "uploading",
          progress: Math.min(Math.max(percent, current?.progress ?? 0), 100),
        }));
      },
    })
      .then(
        () => {
          if (controller.signal.aborted) return;
          set(() => ({ status: "done", progress: 100 }));
          announce(`${item.file.name} envoyé.`);
        },
        () => {
          if (controller.signal.aborted) return;
          set((current) => ({
            status: "failed",
            progress: current?.progress ?? 0,
          }));
          announce(`${item.file.name} n’a pas pu être envoyé.`);
        }
      )
      .finally(() => {
        if (controllers.current.get(item.id) === controller)
          controllers.current.delete(item.id);
      });
  }

  return { uploads, startUpload, cancelUpload, cancelAll };
}

export function FileUpload({
  accept,
  disabled = false,
  label = "Importer des fichiers",
  description = "Déposez vos fichiers ici ou parcourez votre appareil.",
  multiple = true,
  browseLabel = "Parcourir",
  maxSize,
  value,
  onChange,
  onUpload,
}: FileUploadProps) {
  const inputId = useId();
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropzoneRef = useRef<HTMLButtonElement>(null);
  const [internalFiles, setInternalFiles] = useState<FileUploadItem[]>([]);
  const [status, setStatus] = useState("");
  const nextId = useRef(0);
  const removeRefs = useRef(new Map<string, HTMLButtonElement>());
  const files = value ?? internalFiles;

  const { uploads, startUpload, cancelUpload, cancelAll } = useUploads(
    onUpload,
    setStatus
  );

  function update(next: FileUploadItem[]) {
    if (value === undefined) setInternalFiles(next);
    onChange?.(next);
  }

  function addFiles(fileList: FileList | File[]) {
    const incoming = Array.from(fileList).slice(0, multiple ? undefined : 1);
    const acceptedTypes = parseAccept(accept);
    const accepted = incoming.map((file) => {
      nextId.current += 1;
      return {
        id: `${file.name}-${file.lastModified}-${nextId.current}`,
        file,
        error: validateFile(file, acceptedTypes, maxSize),
      };
    });
    if (!multiple) cancelAll();
    update(multiple ? [...files, ...accepted] : accepted);
    const invalidCount = accepted.filter((item) => item.error).length;
    setStatus(describeAdded(accepted.length - invalidCount, invalidCount));
    for (const item of accepted) {
      if (!item.error) startUpload(item);
    }
  }

  function removeFile(item: FileUploadItem) {
    cancelUpload(item.id);
    // Keep keyboard focus in the list: the next row's remove button, else the previous one, else the dropzone.
    const index = files.findIndex((file) => file.id === item.id);
    const neighbor = files[index + 1] ?? files[index - 1];
    update(files.filter((file) => file.id !== item.id));
    setStatus(`${item.file.name} retiré.`);
    requestAnimationFrame(() =>
      (neighbor
        ? removeRefs.current.get(neighbor.id)
        : dropzoneRef.current
      )?.focus()
    );
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
    event.target.value = "";
  }

  const { dragging, dropzoneHandlers } = useFileDrop(disabled, addFiles);
  const swap = reduce ? textSwapReduced : textSwap;

  const height: Transition = reduce
    ? instant
    : { height: motionTokens.spring.smooth, opacity: enter };
  return (
    <div className={styles.root}>
      <input
        accept={accept}
        aria-hidden="true"
        className={styles.input}
        disabled={disabled}
        id={inputId}
        multiple={multiple}
        onChange={handleInput}
        ref={inputRef}
        tabIndex={-1}
        type="file"
      />
      {/* A native button gives Enter/Space activation and focus for free. */}
      <button
        aria-describedby={`${inputId}-description`}
        aria-disabled={disabled}
        className={[
          styles.dropzone,
          dragging ? styles.dragging : "",
          disabled ? styles.disabled : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={() => !disabled && inputRef.current?.click()}
        {...dropzoneHandlers}
        ref={dropzoneRef}
        tabIndex={disabled ? -1 : 0}
        type="button"
      >
        <span className={styles.uploadIcon}>
          <UploadCloud aria-hidden="true" size={20} strokeWidth={1.8} />
        </span>
        {/* While a file hovers over the target the label says what releasing it will do. */}
        <span className={styles.copy}>
          <strong className={styles.label}>
            <AnimatePresence initial={false} mode="popLayout">
              <Swap
                className={styles.labelText}
                key={dragging ? "drop" : "idle"}
                {...swap}
              >
                {dragging
                  ? `Déposer pour ajouter ${multiple ? "des fichiers" : "un fichier"}`
                  : label}
              </Swap>
            </AnimatePresence>
          </strong>
          <span id={`${inputId}-description`}>{description}</span>
        </span>
        <span className={styles.browse}>{browseLabel}</span>
      </button>
      {/* The live region stays mounted; its frame opens on the first message and each new message rises in. */}
      <motion.div
        animate={{ height: status ? "auto" : 0 }}
        className={styles.statusFrame}
        initial={false}
        transition={height}
      >
        <p aria-atomic="true" aria-live="polite" className={styles.status}>
          <AnimatePresence initial={false} mode="popLayout">
            {status ? (
              <Swap className={styles.statusText} key={status} {...swap}>
                {status}
              </Swap>
            ) : null}
          </AnimatePresence>
        </p>
      </motion.div>
      {/* Rows open and close their own height, so the list closes the gap when a file is removed. */}
      <motion.ul
        animate={{ paddingTop: files.length ? 6 : 0 }}
        aria-hidden={files.length === 0 ? true : undefined}
        aria-label="Fichiers sélectionnés"
        className={styles.fileList}
        initial={false}
        transition={reduce ? instant : motionTokens.spring.smooth}
      >
        <AnimatePresence initial={false}>
          {files.map((item) => (
            <motion.li
              animate={{ height: "auto", opacity: 1 }}
              className={styles.fileRow}
              exit={
                reduce
                  ? fadeOut
                  : {
                      height: 0,
                      opacity: 0,
                      transition: {
                        height: motionTokens.spring.smooth,
                        opacity: exitFast,
                      },
                    }
              }
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              key={item.id}
              transition={height}
            >
              <FileRow
                item={item}
                onRemove={() => removeFile(item)}
                onRetry={() => startUpload(item)}
                reduce={reduce}
                removeRef={(node) => {
                  if (node) removeRefs.current.set(item.id, node);
                  else removeRefs.current.delete(item.id);
                }}
                upload={uploads[item.id]}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
