/* Interfaz bilingüe: solo etiquetas; nunca se traducen los datos del usuario. */
(() => {
"use strict";
const EN = {"Catálogo de productos":"Product catalog","Tamaño de letra": "Text size", "Guía de voz": "Voice guidance", "Anuncia controles, pantallas y confirmaciones. Si usas VoiceOver, puedes dejar esta guía desactivada.": "Announces controls, screens and confirmations. If you use VoiceOver, you can leave this guide off.", "Esta es la guía de voz de Mi Recetario.": "This is the Mi Recetario voice guide.", "Detener lectura": "Stop reading", "Escuchar receta": "Listen to recipe", "Escuchar paso": "Listen to step", "Tu navegador no dispone de voz. Puedes usar el lector de pantalla del dispositivo.": "Speech is unavailable in this browser. You can use your device’s screen reader.", "Activado": "On", "Desactivado": "Off", "Paso": "Step","Accesibilidad": "Accessibility", "Ajustes para personas con discapacidad visual.": "Settings for people with visual impairments.", "Brillo de la aplicación": "App brightness", "Solo cambia el brillo dentro de Mi Recetario.": "Only changes brightness inside Mi Recetario.", "Tipo de letra": "Font family", "Del dispositivo": "Device default", "Sin remates (Arial)": "Sans serif (Arial)", "Con remates (Georgia)": "Serif (Georgia)", "Texto en negrita": "Bold text", "Alto contraste": "High contrast", "Sonidos de interacción": "Interaction sounds", "Escuchar ejemplo": "Play sample", "Los sonidos acompañan los controles. La alarma del temporizador se configura por separado.": "Sounds accompany controls. The timer alarm is configured separately.", "Restablecer accesibilidad": "Reset accessibility settings", "Vista previa: ingredientes y pasos de tu receta.": "Preview: ingredients and steps for your recipe.", "No se pudo reproducir el sonido.": "Sound could not be played.",
  "Mi lista de compras": "My shopping list",
  "Agrega lo que necesitas, aunque no tengas recetas ni comidas planificadas.": "Add whatever you need, even without recipes or planned meals.",
  "Lista personal": "Personal list",
  "Tienda simulada": "Simulated store",
  "Agregar desde recetas o un plan es opcional.": "Adding from recipes or a meal plan is optional.",
  "Por ejemplo: arroz, leche o huevos": "For example: rice, milk or eggs",
  "Cancelar edición": "Cancel editing",
  "Producto guardado en tu lista.": "Product saved to your list.",
  "Productos agregados al inventario.": "Products added to inventory.",
  "Agregar comprados al inventario": "Add purchased items to inventory",
  "Tu lista está vacía. Agrega tu primer producto arriba.": "Your list is empty. Add your first item above.",
  "Ver mis recetas": "View my recipes",
  "Ver plan de comida": "View meal plan",
  "Opciones para agregar ingredientes": "Options for adding ingredients",

  "PERSONALIZAR": "PERSONALIZE",
  "Inicio": "Home",
  "Favoritos": "Favorites",
  "Inventario": "Inventory",
  "Compras": "Shopping",
  "Perfil": "Profile",
  "Navegación principal": "Main navigation",
  "Tu cocina, organizada": "Your kitchen, organized",
  "TU COCINA, ORGANIZADA": "YOUR KITCHEN, ORGANIZED",
  "Algo rico empieza aquí.": "Something delicious starts here.",
  "Guarda tus ideas. Organiza tus ingredientes. Disfruta cocinar.": "Save your ideas. Organize your ingredients. Enjoy cooking.",
  "recetas": "recipes",
  "favoritas": "favorites",
  "ingredientes": "ingredients",
  "Buscar recetas": "Search recipes",
  "Catálogo": "Discover",
  "¿Qué puedo cocinar?": "What can I cook?",
  "Planificar comida": "Meal planner",
  "Descubre nuevas ideas": "Find new inspiration",
  "Usa lo que ya tienes": "Use what you have",
  "Todo listo para cocinar": "Get ready to cook",
  "Todas": "All",
  "Desayuno": "Breakfast",
  "Almuerzo": "Lunch",
  "Cena": "Dinner",
  "Postres": "Desserts",
  "Bebidas": "Drinks",
  "Fácil": "Easy",
  "Media": "Medium",
  "Difícil": "Hard",
  "Mis favoritos": "My favorites",
  "Mis recetas": "My recipes",
  "Todavía no hay favoritos": "No favorites yet",
  "No encontramos recetas": "No recipes found",
  "Toca el corazón de una receta para guardarla.": "Tap a recipe’s heart to save it.",
  "Prueba otra búsqueda o agrega una receta.": "Try another search or add a recipe.",
  "Agregar receta": "Add recipe",
  "Abrir receta": "Open recipe",
  "Agregar a favoritos": "Add to favorites",
  "Quitar de favoritos": "Remove from favorites",
  "‹ Volver a recetas": "‹ Back to recipes",
  "Ingredientes": "Ingredients",
  "Preparación": "Directions",
  "Calcular ingredientes faltantes": "Find missing ingredients",
  "Confirmar receta preparada": "Confirm recipe cooked",
  "♥ Quitar de favoritos": "♥ Remove from favorites",
  "♡ Agregar a favoritos": "♡ Add to favorites",
  "Editar receta": "Edit recipe",
  "Eliminar receta": "Delete recipe",
  "‹ Cancelar": "‹ Cancel",
  "Nueva receta": "New recipe",
  "Nombre": "Name",
  "Categoría": "Category",
  "Dificultad": "Difficulty",
  "Minutos": "Minutes",
  "Porciones": "Servings",
  "Emoji del plato": "Dish emoji",
  "Ingredientes (uno por línea)": "Ingredients (one per line)",
  "Pasos (uno por línea)": "Steps (one per line)",
  "Guardar receta": "Save recipe",
  "Agrega al menos un ingrediente y un paso.": "Add at least one ingredient and one step.",
  "Mi perfil": "My profile",
  "Funciona sin Internet después de abrirla una vez en Safari. Consulta el estado de sincronización abajo. Los cambios sin conexión quedan pendientes hasta sincronizar.": "Works offline after you open it once in Safari. Check the sync status below. Offline changes stay pending until synced.",
  "Cerrar sesión": "Sign out",
  "Exportar mis recetas": "Export my recipes",
  "Importar respaldo JSON": "Import JSON backup",
  "El archivo no es un respaldo válido de Mi Recetario.": "This file is not a valid Mi Recetario backup.",
  "Tus recetas, a tu manera": "Your recipes, your way",
  "Crear cuenta": "Create account",
  "Iniciar sesión": "Sign in",
  "Usuario": "Username",
  "Contraseña": "Password",
  "REGISTRARSE": "SIGN UP",
  "INICIAR SESIÓN": "SIGN IN",
  "Tus datos permanecen en este dispositivo.": "Your data stays on this device.",
  "Volver al nuevo login": "Back to sign in",
  "Usa de 3 a 30 letras o números en el usuario.": "Use 3 to 30 letters or numbers for your username.",
  "Ese usuario ya existe en este teléfono.": "That username already exists on this device.",
  "Usuario o contraseña incorrectos.": "Incorrect username or password.",
  "No se pudo verificar la identidad.": "Could not verify your identity.",
  "No se completó el acceso con Google. Intenta de nuevo.": "Google sign-in was not completed. Try again.",
  "No se pudo completar el acceso.": "Could not complete sign-in.",
  "Bienvenido de nuevo": "Welcome back",
  "Crea tu cuenta": "Create your account",
  "Recuperar contraseña": "Reset password",
  "Verifica tu correo": "Verify your email",
  "Introduce el código": "Enter your code",
  "Nueva contraseña": "New password",
  "Tus mejores recetas te esperan.": "Your favorite recipes are waiting.",
  "Guarda tus recetas en un espacio personal.": "Keep your recipes in your own space.",
  "Te enviaremos un código para restablecerla.": "We’ll email you a code to reset it.",
  "Escribe el código que recibiste por correo.": "Enter the code we emailed you.",
  "Escribe el código de recuperación recibido.": "Enter the recovery code you received.",
  "Elige una contraseña de al menos 8 caracteres.": "Choose a password with at least 8 characters.",
  "Correo electrónico": "Email address",
  "¿Olvidaste tu contraseña?": "Forgot your password?",
  "Confirmar contraseña": "Confirm password",
  "De 3 a 30 letras, números o guion bajo": "3 to 30 letters, numbers or underscores",
  "Código de verificación": "Verification code",
  "Enviar código": "Send code",
  "Verificar correo": "Verify email",
  "Verificar código": "Verify code",
  "Guardar contraseña": "Save password",
  "o continúa con": "or continue with",
  "Reenviar código": "Resend code",
  "¿No tienes cuenta?": "Don’t have an account?",
  "Regístrate": "Sign up",
  "¿Ya tienes cuenta?": "Already have an account?",
  "Inicia sesión": "Sign in",
  "Volver al inicio de sesión": "Back to sign in",
  "Acceder a mi cuenta local anterior": "Access my previous local account",
  "El acceso requiere conexión.": "Sign-in requires an Internet connection.",
  "Tus recetas quedan disponibles en este dispositivo.": "Your recipes remain available on this device.",
  "Mostrar contraseña": "Show password",
  "Ocultar contraseña": "Hide password",
  "Espera un minuto antes de solicitar otro código.": "Wait a minute before requesting another code.",
  "Si la solicitud es válida, recibirás un nuevo código.": "If the request is valid, you’ll receive a new code.",
  "Las contraseñas no coinciden.": "Passwords don’t match.",
  "La confirmación por correo debe estar activada en el servicio de autenticación.": "Email confirmation must be enabled in the authentication service.",
  "Si el correo permite el registro, recibirás un código. Revisa también spam.": "If this email can be registered, you’ll receive a code. Check your spam folder too.",
  "Si existe una cuenta con ese correo, recibirás un código.": "If an account exists with that email, you’ll receive a code.",
  "Código verificado. Ahora puedes cambiar tu contraseña.": "Code verified. You can now change your password.",
  "Contraseña actualizada. Inicia sesión con tu nueva contraseña.": "Password updated. Sign in with your new password.",
  "Correo o contraseña incorrectos.": "Incorrect email or password.",
  "Verifica primero tu correo.": "Verify your email first.",
  "El código es incorrecto o ha caducado.": "The code is incorrect or has expired.",
  "No se pudo completar. Intenta de nuevo.": "Could not complete the request. Try again.",
  "El acceso por correo y Google todavía no está configurado.": "Email and Google sign-in have not been configured yet.",
  "Conéctate a Internet para acceder o verificar tu correo.": "Connect to the Internet to sign in or verify your email.",
  "Pendiente de sincronizar": "Waiting to sync",
  "Cambios guardados en este dispositivo; pendientes de sincronizar": "Changes saved on this device; waiting to sync",
  "Cuenta local: datos solo en este dispositivo": "Local account: data is stored only on this device",
  "Sin conexión: cambios guardados en este dispositivo": "Offline: changes saved on this device",
  "Sincronizando…": "Syncing…",
  "Inicia sesión de nuevo para sincronizar.": "Sign in again to sync.",
  "Hay cambios en otro dispositivo. Abre Perfil para resolverlos.": "There are changes on another device. Open Profile to resolve them.",
  "¿Cargar los datos de la nube? Tus cambios locales se guardarán en un respaldo descargado antes de reemplazarlos.": "Load cloud data? Your local changes will be downloaded as a backup before being replaced.",
  "Hay cambios pendientes": "There are changes waiting to sync",
  "Sincronizado con Supabase": "Synced with Supabase",
  "Sonido del temporizador": "Timer sound",
  "El sonido elegido se aplica a todos tus temporizadores.": "Your chosen sound applies to all your timers.",
  "Sonido": "Sound",
  "Probar sonido": "Test sound",
  "Sonido guardado.": "Sound saved.",
  "No se pudo activar el sonido. Revisa el volumen y los permisos del navegador.": "Could not enable sound. Check your volume and browser permissions.",
  "Prueba reproducida. Ajusta el volumen multimedia si no la escuchas.": "Test sound played. Adjust your media volume if you can’t hear it.",
  "Datos entre dispositivos": "Data across devices",
  "Sincronizar / resolver conflicto": "Sync / resolve conflict",
  "Respaldar recetas e inventario": "Back up recipes and inventory",
  "Mi inventario": "My inventory",
  "Lo que tienes en tu cocina.": "What’s in your kitchen.",
  "Editar ingrediente": "Edit ingredient",
  "Agregar ingrediente": "Add ingredient",
  "Ingrediente": "Ingredient",
  "Cantidad": "Quantity",
  "Unidad": "Unit",
  "Guardar existencia": "Save stock",
  "Editar": "Edit",
  "Eliminar": "Delete",
  "Agrega tu primer ingrediente.": "Add your first ingredient.",
  "Revisa el nombre y la cantidad.": "Check the name and quantity.",
  "¿Eliminar esta existencia?": "Delete this stock item?",
  "Lista para el supermercado": "Grocery list",
  "Demostración: precios de ejemplo. No se cobra dinero ni se envían productos.": "Demo: sample prices. No money is charged and no products are shipped.",
  "Ingredientes faltantes": "Missing ingredients",
  "Cerrar lista de faltantes": "Close missing ingredients",
  ": faltan": ": missing",
  "· Hay existencias en otra unidad.": "· Some stock uses a different unit.",
  "Tienes todo lo cuantificado.": "You have all the measured ingredients.",
  "Las unidades como tazas y cucharadas requieren medición manual; no se convierten a gramos.": "Units such as cups and tablespoons need manual measurement; they are not converted to grams.",
  "Guardar faltantes en mi lista": "Save missing items to my list",
  "Agregar faltantes al carrito": "Add missing items to cart",
  "Productos": "Products",
  "Agregar": "Add",
  "Agregar otro producto": "Add another product",
  "Cantidad por paquete": "Quantity per package",
  "Precio por paquete (RD$)": "Price per package (RD$)",
  "Agregar al carrito": "Add to cart",
  "Mi carrito": "My cart",
  "Paquetes": "Packages",
  "Quitar": "Remove",
  "Tu carrito está vacío.": "Your cart is empty.",
  "Método de demostración": "Demo payment method",
  "Tarjeta — simulada": "Card — simulated",
  "Contra entrega — simulada": "Cash on delivery — simulated",
  "Confirmar compra simulada": "Confirm simulated purchase",
  "Historial de compras": "Purchase history",
  "Recibido · inventario actualizado": "Received · inventory updated",
  "Pendiente de recepción simulada": "Waiting for simulated delivery",
  "Confirmar recepción simulada": "Confirm simulated delivery",
  "Aún no tienes compras.": "No purchases yet.",
  "¿Confirmar esta compra simulada? No se cobrará dinero.": "Confirm this simulated purchase? No money will be charged.",
  "¿Confirmar que recibiste estos productos y sumarlos al inventario?": "Confirm that you received these products and add them to inventory?",
  "Faltantes agregados. Los productos sin precio de catálogo aparecen a RD$ 0.00; puedes quitarlos y usar “Agregar otro producto” para fijar un precio.": "Missing items added. Items with no catalog price show RD$ 0.00; you can remove them and use “Add another product” to set a price.",
  "Compra externa · importe no registrado": "External purchase · amount not recorded",
  "Foto de la receta": "Recipe photo",
  "Elegir foto": "Choose photo",
  "Quitar foto": "Remove photo",
  "Vista previa de la receta": "Recipe preview",
  "Sin foto. Se mostrará el emoji del plato.": "No photo. The dish emoji will be shown.",
  "Foto quitada. Guarda la receta para confirmar.": "Photo removed. Save the recipe to confirm.",
  "Preparando foto…": "Preparing photo…",
  "Elige una foto de menos de 20 MB.": "Choose a photo smaller than 20 MB.",
  "Foto lista. Guarda la receta para confirmar.": "Photo ready. Save the recipe to confirm.",
  "No se pudo preparar la foto. Prueba una imagen JPG o PNG más pequeña.": "Could not prepare the photo. Try a smaller JPG or PNG image.",
  "No se pudo abrir la foto. Prueba una imagen JPG o PNG.": "Could not open the photo. Try a JPG or PNG image.",
  "Nombre del ingrediente": "Ingredient name",
  "Cantidad necesaria": "Required quantity",
  "Unidad del ingrediente": "Ingredient unit",
  "Cantidades para inventario": "Inventory quantities",
  "Conserva la lista descriptiva de arriba. Aquí registra todos los ingredientes que deseas controlar. Los que no cuantifiques no se descontarán.": "Keep the descriptive list above. Enter all ingredients you want to track here. Ingredients without quantities won’t be deducted.",
  "Agregar cantidad": "Add quantity",
  "Temporizadores opcionales": "Optional timers",
  "Cada fila corresponde al número de paso de la preparación. Deja minutos y segundos en 0 para no usar temporizador.": "Each row matches a cooking step. Leave minutes and seconds at 0 to skip its timer.",
  "Segundos": "Seconds",
  "Clásico": "Classic",
  "Digital": "Digital",
  "Suave": "Gentle",
  "Campana": "Bell",
  "Iniciar": "Start",
  "Pausar": "Pause",
  "Reiniciar": "Reset",
  "Tiempo terminado · pulsa Probar sonido para activar el audio": "Time’s up · tap Test sound to enable audio",
  "Tiempo terminado": "Time’s up",
  "En marcha": "Running",
  "Listo": "Ready",
  "Pausado": "Paused",
  "Agregar al plan de comida": "Add to meal plan",
  "Edita la receta y agrega cantidades para inventario.": "Edit the recipe and add inventory quantities.",
  "Edita la receta y agrega cantidades.": "Edit the recipe and add quantities.",
  "Preparación registrada. Inventario actualizado.": "Cooking recorded. Inventory updated.",
  "Catálogo de recetas": "Recipe catalog",
  "Ideas para tu cocina. Guarda una copia para editarla y planificar tu comida.": "Ideas for your kitchen. Save a copy to edit it and plan your meals.",
  "Buscar receta": "Search recipes",
  "Arroz, pollo…": "Arroz, pollo…",
  "Buscar": "Search",
  "No encontramos recetas con ese nombre.": "No recipes found with that name.",
  "Ingredientes y preparación": "Ingredients and directions",
  "Abrir en mi recetario": "Open in my recipe book",
  "Guardar en mi recetario": "Save to my recipe book",
  "Busca coincidencias en tu recetario y en el catálogo.": "Find matches in your recipes and the catalog.",
  "Ingredientes disponibles": "Available ingredients",
  "Arroz, huevos, pollo": "Rice, eggs, chicken",
  "Separa los nombres con comas o líneas. Incluye también agua, aceite y sal si los tienes.": "Separate names with commas or new lines. Include water, oil and salt if you have them.",
  "Usar ingredientes del inventario": "Use inventory ingredients",
  "La búsqueda compara nombres. Revisa las cantidades, los ingredientes y las porciones antes de cocinar.": "Search compares names. Check quantities, ingredients and servings before cooking.",
  "Coinciden todos los ingredientes": "All ingredients match",
  "No encontramos coincidencias. Prueba con otros ingredientes.": "No matches found. Try other ingredients.",
  "Combina tus recetas y ajusta las porciones de cada plato.": "Combine recipes and adjust the servings for each dish.",
  "Seleccionar más recetas": "Choose more recipes",
  "Ingredientes ajustados a estas porciones": "Ingredients adjusted to these servings",
  "Sin cantidades: edita esta receta para incluirla en el cálculo": "No quantities: edit this recipe to include it in the calculation",
  "Ver pasos y temporizadores": "View steps and timers",
  "Quitar del plan": "Remove from plan",
  "No has seleccionado recetas. Abre una receta y pulsa “Agregar al plan de comida”.": "No recipes selected. Open a recipe and tap “Add to meal plan”.",
  "Calcular faltantes de toda la comida": "Find missing items for the whole meal",
  "Agregar faltantes a mi lista de compras": "Add missing items to my grocery list",
  "Confirmar comida preparada": "Confirm meal cooked",
  "Cancelar plan": "Cancel plan",
  "Registra las cantidades de todas las recetas antes de calcular la comida.": "Enter quantities for every recipe before calculating the meal.",
  "¿Quitar todas las recetas del plan?": "Remove all recipes from the plan?",
  "¿Confirmar que preparaste todas las recetas del plan? Se descontarán las cantidades ajustadas y se vaciará el plan.": "Confirm that you cooked every recipe in the plan? Adjusted quantities will be deducted and the plan will be cleared.",
  "Comida registrada e inventario actualizado.": "Meal recorded and inventory updated.",
  "Marca lo comprado y confirma las cantidades que trajiste a casa.": "Check off purchased items and confirm the quantities you brought home.",
  "Editar producto": "Edit product",
  "Agregar producto": "Add product",
  "Producto": "Product",
  "Guardar producto": "Save product",
  "No hay pendientes.": "No pending items.",
  "Aún no has marcado productos.": "No items checked off yet.",
  "Confirmar llegada a casa": "Confirm items brought home",
  "Antes de confirmar, edita las cantidades si compraste más o menos. Los productos confirmados se suman al inventario y salen de esta lista.": "Before confirming, edit quantities if you bought more or less. Confirmed products are added to inventory and removed from this list.",
  "¿Sumar al inventario los productos marcados y retirarlos de la lista?": "Add checked items to inventory and remove them from the list?",
  "unidad": "unit",
  "taza": "cup",
  "cucharada": "tbsp",
  "cucharadita": "tsp",
  "Apariencia e idioma": "Appearance and language",
  "Haz que este espacio se sienta tuyo.": "Make this space your own.",
  "Tema de la aplicación": "App theme",
  "Claro": "Light",
  "Oscuro": "Dark",
  "Sistema": "System",
  "Sigue el modo de tu dispositivo.": "Follows your device’s appearance.",
  "Idioma": "Language",
  "Los nombres y textos de tus recetas se conservan tal como los escribiste.": "Recipe names and text stay exactly as you wrote them.",
  "Preferencias guardadas.": "Preferences saved.",
  "No se pudieron guardar las preferencias. Revisa el espacio disponible.": "Could not save preferences. Check available storage.",
  "Cambiar a modo oscuro": "Switch to dark mode",
  "Cambiar a modo claro": "Switch to light mode",
  "Cambiar idioma": "Change language",
  "Con conexión": "Online",
  "Sin conexión": "Offline",
  "Receta guardada.": "Recipe saved.",
  "Receta agregada a favoritos.": "Recipe added to favorites.",
  "Receta quitada de favoritos.": "Recipe removed from favorites.",
  "Existencia guardada.": "Stock saved.",
  "Producto agregado al carrito.": "Product added to cart.",
  "Cerrar aviso": "Dismiss notification",
  "Abrir menú": "Open menu",
  "Cerrar": "Close"
};
const KEY='mi-recetario-preferences-v1';
const media=window.matchMedia('(prefers-color-scheme: dark)');
const languages=['es','en'],themes=['light','dark','system'];
let bridge=null,observer=null,queued=false,toastTimeout;
const defaults={size:100,brightness:100,font:'system',bold:false,contrast:false,sounds:false};
let current=valid({});
try{const value=JSON.parse(localStorage.getItem(KEY)||'{}');current=valid(value)}catch{}
function valid(value){return {size:[100,125,150,175,200].includes(value?.size)?value.size:100,brightness:Number.isInteger(value?.brightness)?Math.min(100,Math.max(75,value.brightness)):100,font:['arial','georgia'].includes(value?.font)?value.font:'system',bold:value?.bold===true,contrast:value?.contrast===true,sounds:value?.sounds===true,language:languages.includes(value?.language)?value.language:'es',theme:themes.includes(value?.theme)?value.theme:'system'}}
function resolveTheme(){return current.theme==='system'?(media.matches?'dark':'light'):current.theme}
function applyPreferences(){
 const stored=bridge?.user()?.pantry?.preferences;if(stored)current=valid(stored);
 const root=document.documentElement;
 root.style.setProperty("--type-scale",String(current.size/100));root.dataset.large=String(current.size>=150);
 Object.assign(root.dataset,{font:current.font,bold:String(current.bold),contrast:String(current.contrast)});
 root.style.setProperty('--dim',String(1-current.brightness/100));
 document.documentElement.lang=current.language;
 document.documentElement.dataset.theme=resolveTheme();
 document.documentElement.dataset.themePreference=current.theme;
 document.documentElement.style.colorScheme=resolveTheme();
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',resolveTheme()==='dark'?'#151b19':'#f6f5ef');
}
applyPreferences();
media.addEventListener('change',()=>{if(current.theme==='system'){applyPreferences();translatePage()}});
function t(text){
 const input=String(text??'');if(current.language!=='en')return input;
 const value=input.trim();let out=EN[value];
 if(out===undefined){
  const rules=[
   [/^Abrir receta: (.*)$/,(_,name)=>`Open recipe: ${name}`],
   [/^Paquetes de (.*)$/,(_,name)=>`Packages of ${name}`],
   [/^(\d+) receta(s?)$/,(_,n)=>`${n} recipe${n==='1'?'':'s'}`],
   [/^(\d+) recetas en tu recetario\.$/,(_,n)=>`${n} recipes in your recipe book.`],
   [/^(Existencias|Pendientes|Comprados) \((\d+)\)$/,(_,label,n)=>`${({Existencias:'In stock',Pendientes:'Pending',Comprados:'Purchased'})[label]} (${n})`],
   [/^(\d+) sugerencias$/,(_,n)=>`${n} suggestions`],
   [/^Faltan (\d+) ingredientes$/,(_,n)=>`${n} ingredients missing`],
   [/^(\d+) coincidencias(.*)$/,(_,n,rest)=>`${n} matches${rest.replace(' · Faltan: ',' · Missing: ')}`],
   [/^Paso (\d+):$/,(_,n)=>`Step ${n}:`],
   [/^Pedido (.+)$/,(_,id)=>`Order ${id}`],
   [/^¿Eliminar la receta «(.+)»\?$/,(_,name)=>`Delete the recipe “${name}”?`],
   [/^¿Importar (\d+) recetas\? Reemplazará las recetas actuales de este usuario\.$/,(_,n)=>`Import ${n} recipes? This will replace this user’s current recipes.`],
   [/^Faltan: ([\s\S]+)$/,(_,items)=>`Missing: ${items}`],
   [/^¿Descontar estos ingredientes por una preparación\? Solo se descontarán las cantidades registradas:([\s\S]+)$/,(_,items)=>`Deduct these ingredients for one preparation? Only the recorded quantities will be deducted:${items}`],
   [/^No se pudo sincronizar: ([\s\S]+)\. Consulta ACTIVAR-INVENTARIO.md\.$/,(_,why)=>`Could not sync: ${EN[why]||why}. See ACTIVAR-INVENTARIO.md.`]
  ];
  for(const [pattern,replacement] of rules){if(pattern.test(value)){out=value.replace(pattern,replacement);break}}
 }
 if(out===undefined){
  // Only a numeric metadata string: categories and canonical unit IDs stay unchanged in storage.
  if(/^(?:\d|Fácil|Media|Difícil|Desayuno|Almuerzo|Cena|Postres|Bebidas|:|·)/.test(value))
   out=value.replace(/\bporciones\b/g,'servings').replace(/por paquete/g,'per package').replace(/\b(unidad|taza|cucharada|cucharadita|Fácil|Media|Difícil|Desayuno|Almuerzo|Cena|Postres|Bebidas)\b/g,m=>EN[m]||m);
  else out=value;
 }
 return input.slice(0,input.indexOf(value))+out+input.slice(input.indexOf(value)+value.length);
}
const sources=new WeakMap(),attributes=new WeakMap();
function translatePage(){
 const root=document.querySelector('#app');if(!root)return;
 observer?.disconnect();
 try{
  root.querySelectorAll('option:not([value])').forEach(option=>option.setAttribute('value',option.textContent));
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
   if(node.parentElement?.closest('[translate="no"],script,style,textarea'))continue;
   const previous=sources.get(node),source=previous&&node.nodeValue===previous.output?previous.source:node.nodeValue;
   const output=t(source);sources.set(node,{source,output});if(node.nodeValue!==output)node.nodeValue=output;
  }
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{
   if(el.closest('[translate="no"]')||el.hasAttribute('data-no-i18n-attrs'))return;
   let previous=attributes.get(el)||{};
   ['placeholder','aria-label','title'].forEach(key=>{
    if(!el.hasAttribute(key))return;
    const old=el.getAttribute(key),source=previous[key]&&previous[key].output===old?previous[key].source:old,output=t(source);
    previous[key]={source,output};if(output!==old)el.setAttribute(key,output);
   });attributes.set(el,previous);
  });
  root.querySelectorAll('[data-language-toggle]').forEach(b=>{b.textContent=current.language==='es'?'EN':'ES';b.setAttribute('aria-label',current.language==='es'?'Switch to English':'Cambiar a español')});
  root.querySelectorAll('[data-theme-toggle]').forEach(b=>{b.innerHTML=icon(resolveTheme()==='dark'?'sun':'moon');b.setAttribute('aria-label',t(resolveTheme()==='dark'?'Cambiar a modo claro':'Cambiar a modo oscuro'))});
  root.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(current.theme===b.dataset.themeChoice)));
  for(const el of root.querySelectorAll('[data-access]')){
   const v=current[el.dataset.access];if(el.type==='checkbox')el.checked=v;else el.value=v;
  }
  const out=root.querySelector('#bright-value');if(out && out.textContent!==current.brightness+'%')out.textContent=current.brightness+'%';
  const language=root.querySelector('#profile-language');if(language)language.value=current.language;
  root.querySelectorAll('[data-connectivity]').forEach(el=>{el.textContent=t(navigator.onLine?'Con conexión':'Sin conexión');el.parentElement.classList.toggle('is-offline',!navigator.onLine)});
  const page=root.querySelector('.shell')?.dataset.page;
  if(page){const active=page==='productos'?'profile':['inventory','profile','favorites'].includes(page)?page:['shop','shopping-list'].includes(page)?'shopping-list':'home';root.querySelectorAll('.nav [data-go]').forEach(b=>{b.classList.toggle('active',b.dataset.go===active);if(b.dataset.go===active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});}
 }finally{observer?.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','title']});}
}
function schedule(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;translatePage()})}
function setPreferences(patch){
 const previous={...current},u=bridge?.user(),previousSaved=u?.pantry?.preferences;
 current=valid({...current,...patch});
 try{
  if(u){u.pantry??={inventory:[],cart:[],orders:[],cooked:[]};u.pantry.preferences={...current};bridge.save()}
  localStorage.setItem(KEY,JSON.stringify(current));
 }catch{
  current=previous;if(u?.pantry){if(previousSaved)u.pantry.preferences=previousSaved;else delete u.pantry.preferences}
  applyPreferences();translatePage();toast('No se pudieron guardar las preferencias. Revisa el espacio disponible.');return;
 }
 applyPreferences();translatePage();toast('Preferencias guardadas.');
}
function icon(name){const paths={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
 box:'<path d="m3 7 9-4 9 4v11l-9 4-9-4Z"/><path d="m3 7 9 4 9-4M12 11v11M7 5l10 4"/>',
 bag:'<path d="M5 7h14l2 14H3L5 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
 moon:'<path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 system:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 book:'<path d="M12 5v16M3 3c4-1 6 0 9 2 3-2 5-3 9-2v16c-4-1-6 0-9 2-3-2-5-3-9-2Z"/>',
 spark:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5ZM20 2v4m-2-2h4"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18m-13 5h2m4 0h2"/>',
 arrow:'<path d="M5 12h14m-5-5 5 5-5 5"/>'
 };return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.book}</svg>`;
}
function quickControls(){return `<div class="quick-controls"><button type="button" class="icon-button" data-theme-toggle aria-label="Cambiar a modo oscuro">${icon('moon')}</button><button type="button" class="language-button" data-language-toggle aria-label="Cambiar idioma">EN</button></div>`}
function profile(){const section=document.createElement('section');section.className='panel preferences-panel';section.innerHTML=`<div class="section-kicker">PERSONALIZAR</div><h2>Apariencia e idioma</h2><p class="muted">Haz que este espacio se sienta tuyo.</p><fieldset><legend>Tema de la aplicación</legend><div class="theme-choices">${[['light','sun','Claro'],['dark','moon','Oscuro'],['system','system','Sistema']].map(([key,svg,label])=>`<button type="button" data-theme-choice="${key}" aria-pressed="${current.theme===key}">${icon(svg)}<span>${label}</span></button>`).join('')}</div></fieldset><p class="preference-hint">Sigue el modo de tu dispositivo.</p><label class="field" for="profile-language">Idioma<select id="profile-language"><option value="es" lang="es" translate="no">Español</option><option value="en" lang="en" translate="no">English</option></select></label><p class="preference-hint">Los nombres y textos de tus recetas se conservan tal como los escribiste.</p>`;document.querySelector('.profile h1')?.after(section);section.insertAdjacentHTML('afterend',accessPanel());schedule()}
function accessPanel(){return `<section class="panel accessibility" aria-labelledby="access-title"><h2 id="access-title">Accesibilidad</h2><p>Ajustes para personas con discapacidad visual.</p>
<label class="field" for="brightness">Brillo de la aplicación</label><div class="bright-row"><input type="range" id="brightness" data-access="brightness" min="75" max="100" step="5" value="${current.brightness}" aria-describedby="brightness-note"><span id="bright-value">${current.brightness}%</span></div><p id="brightness-note">Solo cambia el brillo dentro de Mi Recetario.</p>
<label class="field">Tipo de letra<select data-access="font"><option value="system">Del dispositivo</option><option value="arial">Sin remates (Arial)</option><option value="georgia">Con remates (Georgia)</option></select></label>
<label class="field">Tamaño de letra<select data-access="size">${[100,125,150,175,200].map(n=>`<option value="${n}">${n}%</option>`).join('')}</select></label>
${[['bold','Texto en negrita'],['contrast','Alto contraste'],['sounds','Guía de voz']].map(([k,label])=>`<label class="access-switch"><input type="checkbox" data-access="${k}"><span>${label}</span></label>`).join('')}
<p>Anuncia controles, pantallas y confirmaciones. Si usas VoiceOver, puedes dejar esta guía desactivada.</p><button type="button" class="secondary" id="sound-example">Escuchar ejemplo</button><p class="notice">Vista previa: ingredientes y pasos de tu receta.</p><button class="secondary" type="button" id="access-reset">Restablecer accesibilidad</button></section>`}
let speechRun=0, lastFocus='', lastAt=0;
function stopVoice(){speechRun++;window.speechSynthesis?.cancel()}
function say(parts,explicit=false){if(!explicit&&!current.sounds)return;
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){if(explicit)toast('Tu navegador no dispone de voz. Puedes usar el lector de pantalla del dispositivo.',false);return}
 stopVoice();const run=speechRun, list=[parts].flat().filter(Boolean).flatMap(x=>String(x).match(/.{1,150}(?:\s+|$)|.{1,150}/gs)||[]);
 function next(){if(run!==speechRun||!list.length)return;const u=new SpeechSynthesisUtterance(list.shift());u.lang=current.language==='en'?'en-US':'es-DO';u.onend=next;window.speechSynthesis.speak(u)}next()}
function nameOf(el){if(!el)return '';let label=el.labels?.[0]?.cloneNode(true);label?.querySelectorAll('input,select,textarea').forEach(n=>n.remove());return (el.getAttribute('aria-label')||label?.textContent||(['INPUT','TEXTAREA','SELECT'].includes(el.tagName)?el.placeholder:el.textContent)||'').trim()}
document.addEventListener('focusin',e=>{if(!current.sounds||!e.target.matches('button,a,input,select,textarea,summary,h1'))return;const n=nameOf(e.target);if(n){lastFocus=n;lastAt=Date.now();say(n)}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='access-reset'){stopVoice();setPreferences(defaults);return}
 if(b.id==='sound-example'){say(t('Esta es la guía de voz de Mi Recetario.'),true);return}
 if(b.hasAttribute('data-stop-reading')){stopVoice();return}
 if(b.hasAttribute('data-read-recipe')||b.hasAttribute('data-read-step')){const detail=b.closest('.detail'),steps=[...detail.querySelectorAll('ol li > span[translate=no]')].map((n,i)=>t('Paso')+' '+(i+1)+'. '+n.textContent);
 say(b.hasAttribute('data-read-step')?steps[Number(b.dataset.readStep)]:[detail.querySelector('h1').textContent,t('Ingredientes'),...[...detail.querySelectorAll('ul li')].map(n=>n.textContent),t('Preparación'),...steps],true);return}
 if(b.hasAttribute('data-go'))stopVoice();
 const n=nameOf(b);if(current.sounds&&n&&(n!==lastFocus||Date.now()-lastAt>750))say(n)
},true);
document.addEventListener('change',e=>{const el=e.target,key=el.dataset?.access;if(!Object.hasOwn(defaults,key))return;const value=el.type==='checkbox'?el.checked:['brightness','size'].includes(key)?Number(el.value):el.value;
 if(key==='sounds'&&!value)stopVoice();setPreferences({[key]:value});if(current.sounds)say(nameOf(el)+': '+(el.type==='checkbox'?t(value?'Activado':'Desactivado'):el.selectedOptions?.[0]?.textContent||value+'%'))});
function toast(message,announce=true){if(announce)say(t(message));const el=document.querySelector('#toast');if(!el)return;clearTimeout(toastTimeout);el.textContent=t(message);el.hidden=false;toastTimeout=setTimeout(()=>el.hidden=true,3400)}
window.RecetarioUI={say,t,icon,quickControls,profile,toast,applyPreferences,locale:()=>current.language==='en'?'en-US':'es-DO',stats:()=>bridge?.user()?.pantry?.inventory?.length||0,alert:message=>window.alert(t(message)),confirm:message=>window.confirm(t(message)),init(b){bridge=b;applyPreferences();schedule()}};
document.addEventListener('DOMContentLoaded',()=>{
 observer=new MutationObserver(schedule);translatePage();
 document.addEventListener('click',event=>{
  const button=event.target.closest('[data-theme-toggle],[data-language-toggle],[data-theme-choice]');
  if(button?.hasAttribute('data-theme-toggle'))setPreferences({theme:resolveTheme()==='dark'?'light':'dark'});
  else if(button?.hasAttribute('data-language-toggle'))setPreferences({language:current.language==='es'?'en':'es'});
  else if(button?.hasAttribute('data-theme-choice'))setPreferences({theme:button.dataset.themeChoice});
  if(event.target.closest('[data-go],[data-detail],[data-edit]'))requestAnimationFrame(()=>{window.scrollTo({top:0,behavior:'instant'});const title=document.querySelector('.shell h1');if(title){title.tabIndex=-1;title.focus({preventScroll:true})}});
 });
 document.addEventListener('change',event=>{if(event.target.id==='profile-language')setPreferences({language:event.target.value})});
 window.addEventListener('online',schedule);window.addEventListener('offline',schedule);
});
})();
