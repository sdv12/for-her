// Permite que Node corra los .ts del repo con imports sin extensión ("./aliases" → "./aliases.ts").
import { registerHooks } from "node:module";
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (e) {
      if (specifier.startsWith(".") && !/\.\w+$/.test(specifier)) return next(specifier + ".ts", context);
      throw e;
    }
  },
});
