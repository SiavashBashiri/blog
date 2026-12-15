import * as runtime from "react/jsx-runtime";

const useMDX = (code: string) => new Function(code)({ ...runtime }).default;

export function MDXContent({ code }: { code: string }) {
  const Component = useMDX(code);
  return <Component />;
}
