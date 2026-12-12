/// <reference types="vite/client" />

declare module "*.wgsl" {
  import type { ShaderSource } from "@vgpu/wgsl";
  const value: ShaderSource;
  export default value;
}
