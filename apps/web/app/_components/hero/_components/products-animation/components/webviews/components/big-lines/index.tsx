export function BigLines() {
  return (
    <div className="flex grow flex-col justify-center gap-y-3">
      <div className="h-2.5 w-[30%] rounded-sm bg-(--primary-color)" />
      <div className="h-4 w-[80%] rounded-sm bg-black" />
      <div className="h-3 w-[60%] rounded-sm bg-gray-300" />
      <div className="mt-1 grid h-7 w-[40%] place-items-center rounded-full bg-(--primary-color) px-4">
        <div className="h-1.5 w-full rounded-sm bg-white" />
      </div>
    </div>
  );
}
