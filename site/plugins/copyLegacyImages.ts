import { plugin as copy } from "gustwind/plugins/copy";

// Keep /img available alongside /assets/img. Gustwind 1 requires unique names.
export const plugin = {
  ...copy,
  meta: { ...copy.meta, name: "jster-legacy-images" },
};
