export declare function build(statics: TemplateStringsArray, ...fields: any[]): any[];
export declare function treeify(built: any[], fields: any[]): any;
export declare function evaluate(
  h: (type: any, props: Record<string, any>, ...children: any[]) => any,
  built: any[],
  fields: any[],
  args: any[]
): any[];

declare const htm: {
  bind<HResult>(
    h: (type: any, props: Record<string, any>, ...children: any[]) => HResult
  ): (strings: TemplateStringsArray, ...values: any[]) => HResult | HResult[];
};
export default htm;
