/* Plain data; no runtime or build dependencies. Code samples use standard C17/C++17 unless noted. */
window.QUESTION_BANK = (() => {
  const topics = {
    Basic: [
      ['Types','What does `sizeof(char)` return in C17 and C++17?',['Always 1','Always 8','The size of an int','It is implementation-defined'],0,'The sizeof operator measures in bytes, and a byte is defined as the size of char.'],
      ['Operators','What is the value of `7 / 2` when both operands are int?',['3','3.5','4','Undefined'],0,'Integer division truncates toward zero.'],
      ['Control flow','How many times does this loop run?',['0','1','2','It never ends'],1,'The condition is checked before the body; i starts at zero and becomes one.','for (int i=0; i<1; ++i) { /* body */ }'],
      ['Arrays','What is the index of the first element in a C array?',['0','1','-1','Depends on compiler'],0,'C arrays are zero-indexed.'],
      ['Pointers','What does `&x` mean when x is an object?',['Address of x','Value stored in x','Dereference x','Logical AND'],0,'Unary & obtains an object’s address.'],
      ['Pointers','What does `*p` mean when p is a valid pointer?',['Object pointed to by p','Address of p','Pointer size','Multiply p'],0,'Unary * dereferences a pointer.'],
      ['Functions','What is the return type of `int main(void)`?',['int','void','char','Implementation-defined'],0,'A hosted C program’s main returns int.'],
      ['Strings','How does a C string indicate its end?',['A null character','A newline','A length prefix','A period'],0,'A C string ends at the first \0 byte.'],
      ['Memory','Which function releases memory allocated by malloc?',['free','delete','dispose','clear'],0,'C’s free releases storage from malloc-family allocation.'],
      ['Preprocessor','What does `#include <stdio.h>` do?',['Includes declarations from a header','Links a library at runtime','Creates a source file','Starts a function'],0,'The preprocessor processes the include directive before compilation.'],
      ['Operators','What is the value of `!0` in C?',['1','0','-1','Undefined'],0,'Logical not yields 1 for a zero operand.'],
      ['Control flow','Which keyword exits the nearest loop immediately?',['break','continue','return','case'],0,'break exits the innermost loop or switch.'],
      ['Control flow','What does `continue` do inside a loop?',['Skips to the next iteration','Exits the loop','Restarts the program','Returns from the function'],0,'It advances control to the next iteration.'],
      ['Types','Which format specifier prints an int with printf?',['%d','%s','%f','%p'],0,'The d conversion specifier expects an int.'],
      ['Functions','In a C function parameter list, what does `void` mean in `f(void)`?',['No parameters','Any number of parameters','One void parameter','No return value'],0,'In C, f(void) explicitly declares no parameters.'],
      ['Arrays','In a function parameter, `int a[]` is adjusted to what type?',['int *','int **','int','Array type retained'],0,'Array parameters are adjusted to pointer parameters.'],
      ['Memory','What does `malloc(n)` guarantee about returned bytes?',['Uninitialized storage','All bytes zero','Storage for n objects of any type','A valid pointer always'],0,'malloc returns uninitialized storage or a null pointer.'],
      ['Pointers','What does a null pointer indicate?',['It points to no object/function','It points to address zero necessarily','It is always invalid to compare','It points to the first array element'],0,'A null pointer value is guaranteed not to point to an object or function.'],
      ['Operators','What does `x += 2` do?',['Adds 2 to x','Compares x with 2','Sets x to 2','Adds x to itself twice'],0,'Compound assignment adds the right operand to the left object.'],
      ['Control flow','Which switch label runs when no case matches?',['default','else','otherwise','fallback'],0,'The optional default label handles unmatched values.'],
      ['Types','What is the type category of `3.0` in C?',['double','float','int','long double'],0,'A floating literal without suffix has type double.'],
      ['Operators','What does `x == y` test?',['Equality','Assignment','Address identity only','Ordering'],0,'== is the equality comparison operator.'],
      ['Strings','Which header declares `strlen`?',['string.h','stdio.h','stdlib.h','ctype.h'],0,'The C string utilities are declared by string.h.'],
      ['Functions','What is recursion?',['A function calling itself','A loop with break','A pointer to a function','A function with no parameters'],0,'A recursive call invokes the same function, directly or indirectly.'],
      ['Standards','Which C standard introduced `//` comments?',['C99','C90','C17','C23 only'],0,'C99 added C++-style line comments.']
    ],
    Intermediate: [
      ['Pointers','What does pointer arithmetic `p + 1` advance by?',['One pointed-to element','One byte','One bit','One int always'],0,'Pointer arithmetic scales by sizeof(*p).'],
      ['Pointers','When is dereferencing a pointer to a local variable valid?',['While that local object is alive','After its function returns','Only if it is const','Never'],0,'The pointer is usable only during the pointed-to object’s lifetime.'],
      ['Arrays','What is `sizeof a / sizeof a[0]` for an actual local array a?',['Number of elements','Number of bytes','Pointer size','Always 0'],0,'Dividing total array bytes by one element’s bytes yields the element count.'],
      ['Memory','What is a memory leak?',['Allocated storage becomes unreachable without release','Reading a variable twice','Using a loop','Freeing a null pointer'],0,'Lost ownership/reference means allocated storage cannot be released.'],
      ['Strings','What is required for `strcpy(dst,src)` to be safe?',['dst has room for the full string and the ranges do not overlap','src is shorter than 1','dst and src overlap','dst is allocated by malloc'],0,'The destination must fit the entire null-terminated string, and strcpy does not support overlapping ranges.'],
      ['Functions','What is the usual C way to modify a caller’s int in a function?',['Pass an int pointer','Pass the int by value','Return void only','Use a global always'],0,'Passing its address lets the function modify the caller’s object.'],
      ['Structs','Can a C struct contain a member whose type is the same struct by value?',['No, it would have infinite size','Yes, always','Only if the member is first','Only in C23'],0,'A struct may contain a pointer to itself, but not a by-value instance of itself.'],
      ['Pointers','What does `const int *p` prevent?',['Modifying *p through p','Changing p to another address','Reading *p','Passing p to a function'],0,'The pointed-to int is const through this access path; p itself may change.'],
      ['Pointers','What does `int * const p` mean?',['p cannot point elsewhere; pointed int may change','Pointed int is const','Both p and int are const','p is a null pointer'],0,'The const qualifies the pointer object, not the pointed-to int.'],
      ['Undefined behavior','What is the behavior of signed integer overflow in C17?',['Undefined behavior','Wraps by standard','Saturates','Raises a required exception'],0,'Signed overflow is undefined in C17.'],
      ['Undefined behavior','Is `i = i++ + 1;` valid portable C17?',['No, unsequenced modification/access is undefined','Yes, i becomes i+2','Yes, i becomes i+1','It is implementation-defined'],0,'The modification and other access to i are unsequenced.'],
      ['Preprocessor','What prevents repeated inclusion of a header conventionally?',['Include guard','Linker flag','main function','volatile'],0,'An #ifndef/#define guard prevents duplicate processing in a translation unit.'],
      ['Memory','What must happen before using a pointer returned by malloc?',['Check for null and initialize storage appropriately','Call free first','Cast it to int','Nothing; it always succeeds'],0,'Allocation can fail; malloc storage is uninitialized.'],
      ['Functions','What does `static` on a file-scope C function do?',['Gives it internal linkage','Makes it execute once','Makes it thread-safe','Allocates it on stack'],0,'A file-scope static function is visible only within that translation unit.'],
      ['Structs','Can `==` compare two C struct values directly?',['No, not as whole structs','Yes, memberwise','Only if packed','Only in C23'],0,'C does not define equality operators for whole struct objects.'],
      ['Pointers','What is a dangling pointer?',['Pointer to an object whose lifetime ended','Pointer set to NULL','Pointer to const','Pointer with no arithmetic'],0,'The pointed-to object no longer exists.'],
      ['Operators','What is the result category of `sizeof`?',['size_t','int','ptrdiff_t','void*'],0,'sizeof produces a value of type size_t.'],
      ['Arrays','Can a function return an array type directly in C?',['No','Yes, for fixed arrays','Yes, only static arrays','Only with malloc'],0,'Functions cannot have array return types; they can return pointers or structs.'],
      ['Recursion','What prevents a recursive function from recursing forever?',['A base case reached by progress','A larger stack','A global variable','The return type'],0,'A reachable base case terminates recursive calls.'],
      ['Types','What does `enum` provide?',['Named integer constants','Dynamic strings','A heap object','A function pointer'],0,'Enumeration constants have integer type semantics.'],
      ['Files','What indicates end-of-file from `fgetc`?',['EOF','\\0','NULL','-1 always as char'],0,'fgetc returns int so it can represent every unsigned-char value and EOF.'],
      ['Undefined behavior','What happens if free is called twice on the same allocated pointer?',['Undefined behavior','The block is freed twice safely','It is ignored by standard','Memory is reallocated'],0,'A pointer may be passed to free only once for that allocation.'],
      ['Pointers','What is the type of `NULL` guaranteed to be?',['A null pointer constant','Always void*','Always integer zero','A pointer to char'],0,'NULL is an implementation-defined null pointer constant macro.'],
      ['Control flow','What does `do { ... } while (0);` guarantee?',['Body executes at least once','Body never executes','Exactly twice','It is not a loop'],0,'A do-while checks its condition after its body.'],
      ['Standards','Is variable length array support required by every C17 implementation?',['No, it is a conditional feature','Yes','Only for globals','Only with C++'],0,'C11 and later allow implementations to omit VLA support.']
    ],
    Advanced: [
      ['Undefined behavior','In C17, may this code be relied on to print 1?',['No: signed overflow is undefined','Yes, modulo arithmetic','Yes, outputs 1','Only on 64-bit'],0,'Signed overflow has undefined behavior; no output is guaranteed.','int x = INT_MAX;\nprintf("%d", x + 1);'],
      ['Memory','What does `realloc(p,n)` guarantee if it fails for nonzero n?',['Original p allocation remains valid','Original allocation is freed','p becomes null automatically','It throws'],0,'On failure realloc returns null and leaves the original allocation untouched.'],
      ['Pointers','What is the strict-aliasing-safe way to inspect an object representation in C?',['Copy bytes through unsigned char','Cast any pointer type and dereference','Use a larger incompatible pointer','Use volatile'],0,'Character types may inspect an object’s representation.'],
      ['Memory','What alignment does malloc provide?',['Alignment suitable for ordinary object types','Alignment for every over-aligned type','One-byte alignment only','No alignment guarantee'],0,'malloc is suitably aligned for types with fundamental alignment requirements.'],
      ['Undefined behavior','What is the behavior of reading an uninitialized automatic int?',['Undefined behavior','Always zero','Unspecified but valid','A trap is required'],0,'An indeterminate value may not be safely read; this use has undefined behavior.','int x;\nprintf("%d", x);'],
      ['Pointers','What is `ptrdiff_t` for?',['Representing differences between pointers into the same array','Representing any address','Storing allocation sizes','Replacing size_t'],0,'Subtracting pointers into the same array yields ptrdiff_t.'],
      ['Memory','What does `volatile` guarantee?',['Observable accesses as specified for volatile objects','Atomicity','Thread safety','No optimization anywhere'],0,'volatile is not a synchronization primitive and does not guarantee atomicity.'],
      ['Concurrency','Which C facility provides atomic integer operations?',['_Atomic from stdatomic.h','volatile int','register int','restrict int'],0,'C11 atomics are declared via _Atomic and the stdatomic.h interface.'],
      ['Types','What does `restrict` promise in C?',['Restricted pointer aliasing for accesses in its scope','Pointer is non-null','Pointer is immutable','Memory is atomic'],0,'It is an aliasing contract that can enable optimization.'],
      ['Preprocessor','What does `#` do to a macro parameter in a function-like macro?',['Stringifies its argument tokens','Concatenates tokens','Evaluates it','Removes it'],0,'The stringizing operator creates a string literal from argument spelling.'],
      ['Preprocessor','What does `##` do in a macro replacement list?',['Pastes preprocessing tokens','Stringifies an argument','Ends macro expansion','Starts a comment'],0,'The token-pasting operator combines tokens.'],
      ['Types','When does integer promotion apply to a small integer type?',['Before many arithmetic operations','Only after printf','Never','Only for pointers'],0,'Integer promotions convert types narrower than int in many expressions.'],
      ['Undefined behavior','What is the behavior of shifting a signed negative value right in C17?',['Implementation-defined','Always arithmetic shift','Undefined','Always zero'],0,'Right shift of a negative signed value is implementation-defined.'],
      ['Undefined behavior','What if a shift count is negative or at least the width of the promoted left operand?',['Undefined behavior','It wraps modulo width','It returns zero','Implementation-defined'],0,'An out-of-range shift count has undefined behavior.'],
      ['Functions','What does `_Noreturn` communicate in C11?',['Function does not return to its caller','Function returns no value','Function is inline','Function is pure'],0,'It indicates that a function does not return normally.'],
      ['Memory','What does flexible array member allow?',['Variable trailing payload in a struct allocation','A struct with no members','Array return types','Stack allocation only'],0,'A final incomplete array member supports variable-sized objects.'],
      ['Pointers','Can pointer arithmetic go beyond one past the end of an array?',['No, forming it is undefined','Yes, but not dereference','Yes, by one more','Only for char*'],0,'Only pointers within the array and one-past may be formed.'],
      ['Memory','What is the effect of free(NULL)?',['No effect','Undefined behavior','Frees all memory','Returns an error'],0,'free explicitly accepts a null pointer and does nothing.'],
      ['Types','Does C guarantee `sizeof(int) == 4`?',['No','Yes in C17','Only on 64-bit','Only with GCC'],0,'C specifies minimum ranges and relative sizes, not a four-byte int.'],
      ['Functions','What must an externally linked object definition have to avoid duplicate definitions?',['Exactly one definition across the program','One definition per header','No declaration','Static storage only'],0,'The one-definition requirement applies to external identifiers.'],
      ['Undefined behavior','Can `printf("%d", (long)1);` be assumed valid?',['No: format and argument types mismatch','Yes, long converts automatically','Yes, printf ignores types','Implementation-defined'],0,'Variadic arguments must match the conversion specifier’s expected type.'],
      ['Memory','What does effective type matter for?',['Accessing allocated storage through typed lvalues','Determining stack size','Choosing printf format','Linkage'],0,'C effective-type rules constrain accesses to objects in allocated storage.'],
      ['Standards','Which standard introduced `_Generic`?',['C11','C99','C90','C23'],0,'C11 added generic selection.'],
      ['Undefined behavior','What is the behavior of modifying a string literal in C?',['Undefined behavior','The literal changes','It is implementation-defined','Compiler error required'],0,'String literal arrays are not modifiable.','char *s = "code";\ns[0] = \'C\';'],
      ['Concurrency','What does a data race between C threads cause?',['Undefined behavior','A guaranteed atomic result','A compile error','Implementation-defined output'],0,'Conflicting unsynchronized non-atomic accesses constitute a data race.']
    ]
  };
  const cppExtras = {
    Basic: [
      ['References','What must a C++ reference be bound to when initialized?',['An object or function','Always nullptr','A type name','A temporary only'],0,'A reference must bind to a suitable object or function.'],['OOP','Which access label allows access from any code?',['public','private','protected','friend-only'],0,'public members are accessible wherever the object itself is accessible.'],['STL','What does `std::vector<int>::size()` return?',['Number of elements','Capacity in bytes','Last index','Pointer'],0,'size() reports the number of elements currently stored.'],['STL','Which header declares `std::string`?',['<string>','<cstring>','<vector>','<iostream>'],0,'The C++ string class is declared in <string>.'],['Memory','What does `new T` normally do?',['Allocates and constructs a T','Only reserves raw bytes','Frees a T','Creates a reference'],0,'A new-expression allocates storage and initializes an object.']
    ],
    Intermediate: [
      ['OOP','When is a virtual destructor important?',['Deleting a derived object through a base pointer','Every class always','Only for stack objects','When using templates'],0,'Polymorphic base classes generally need virtual destructors for correct deletion.'],['Smart pointers','What does `std::unique_ptr` represent?',['Exclusive ownership','Shared ownership','Non-owning reference','Array size'],0,'unique_ptr cannot be copied and expresses sole ownership.'],['Smart pointers','What does `std::make_shared<T>()` return?',['shared_ptr<T>','unique_ptr<T>','T*','weak_ptr<T>'],0,'make_shared creates a shared_ptr-managed object.'],['Templates','When are function templates generally instantiated?',['When used with concrete template arguments','At program startup only','Never','Only at link time'],0,'The compiler instantiates a specialization as needed from uses.'],['STL','What does `std::map` provide?',['Ordered key-value lookup','Unordered keys only','Sequence by insertion order','Duplicate keys by default'],0,'map stores unique keys ordered by its comparator.']
    ],
    Advanced: [
      ['Smart pointers','What happens when the last `shared_ptr` owning an object is destroyed?',['The managed object is destroyed','It remains leaked by definition','It becomes unique_ptr','The program terminates'],0,'The shared object is disposed of when its strong owner count reaches zero.'],['Smart pointers','Why can a shared_ptr cycle leak?',['Strong owners keep each other alive','weak_ptr owns objects','Destructors never run in C++','Cycles are compiler errors'],0,'A cycle of strong references never reaches a zero use count; weak_ptr breaks cycles.'],['Templates','What does `std::move(x)` itself do?',['Casts x to an rvalue expression','Moves bytes immediately','Deletes x','Copies x'],0,'std::move is a cast enabling move overload selection; it does not move by itself.'],['OOP','What is object slicing?',['Copying a derived object into a base object by value loses derived portion','Deleting via virtual destructor','Casting base pointer to derived','Moving a vector'],0,'Value conversion to the base type copies only the base subobject.'],['STL','After `std::vector` reallocation, what happens to pointers into its elements?',['They are invalidated','They remain valid always','Only end() changes','They become shared_ptr'],0,'Reallocation moves elements and invalidates pointers, references, and iterators.']
    ]
  };
  const make = (lang, level) => {
    let rows = topics[level].map(x=>[...x]);
    if (lang === 'C++') {
      // C++ shares the portable fundamentals; add language-specific questions at each level.
      rows = rows.map(row => row);
      for (const row of cppExtras[level]) rows[rows.findIndex(r=>r[0]===row[0])] = row;
      const additions = level==='Basic' ? [
        ['References','What does `const int& r = x` permit through r?',['Reading x, not modifying it','Modifying x','Rebinding r','Deleting x'],0,'A reference to const cannot be used to modify the referred-to int.'],
        ['OOP','Which operator is used to access a member through an object?',['.','->','::','*'],0,'The dot operator accesses a member on an object expression.'],
        ['STL','What does `std::cout << 5` do?',['Writes 5 to standard output','Reads an int','Allocates memory','Returns a vector'],0,'The insertion operator writes to the output stream.'],
        ['Types','What is `auto n = 3;` deduced as?',['int','double','long','unsigned'],0,'The unsuffixed decimal integer literal 3 has type int.'],
        ['Memory','Which expression releases an object created by `new T`?',['delete p','free(p)','delete[] p always','clear(p)'],0,'A single-object new-expression pairs with delete.']
      ] : level==='Intermediate' ? [
        ['References','What is an rvalue reference type written as?',['T&&','T&','T*','const T'],0,'T&& is an rvalue reference declaration.'],
        ['OOP','Which feature enables a derived override through a base reference?',['virtual function','friend function','static function','inline function'],0,'Virtual dispatch selects the final overrider at runtime.'],
        ['STL','What does `std::vector::push_back` do?',['Appends an element','Removes last element','Sorts elements','Reserves exact size'],0,'push_back appends a new element at the end.'],
        ['Templates','What is a class template?',['A recipe for classes parameterized by types/values','A runtime class factory','A virtual class','An alias only'],0,'Template parameters customize a class specialization at compile time.'],
        ['Memory','What is RAII?',['Resource lifetime tied to object lifetime','Runtime array indexing','A compiler optimization','A pointer type'],0,'Construction acquires and destruction releases resources.']
      ] : [
        ['Templates','What does a concept (C++20) constrain?',['Template arguments and requirements','Heap size','Virtual table layout','Linker order'],0,'Concepts express compile-time requirements on template arguments.'],
        ['STL','What does `std::lower_bound` require of its range?',['Partitioned/sorted with respect to the comparison','Unordered elements','A linked list only','Unique elements'],0,'Binary search algorithms require a range partitioned for the comparison.'],
        ['OOP','What does `final` on a virtual function prevent?',['Further overriding','Calling the function','Base class construction','Overloading'],0,'A final virtual function cannot be overridden in a derived class.'],
        ['Smart pointers','What does `weak_ptr::lock()` return?',['A shared_ptr or empty shared_ptr','A raw pointer always','unique_ptr','An exception'],0,'lock atomically obtains shared ownership if the object remains alive.'],
        ['Undefined behavior','What happens when a moved-from std::string is destroyed?',['Valid; its destructor runs normally','Undefined behavior','It must be empty','It leaks'],0,'Moved-from standard library objects remain valid but may have unspecified value.']
      ];
      rows.push(...additions);
    }
    if (lang === 'C++') {
      const replacements = {
        'What does `sizeof(char)` return in C17 and C++17?': ['What does `sizeof(char)` return in C++17?',['Always 1','Always 8','The size of an int','It is implementation-defined'],0,'sizeof(char) is 1 by definition; a byte is the size of char.'],
        'Which format specifier prints an int with printf?': ['With `std::printf`, which format specifier prints an int?',['%d','%s','%f','%p'],0,'The d conversion specifier expects an int.'],
        'In a C function parameter list, what does `void` mean in `f(void)`?': ['In a C++ declaration, what does `f()` mean?',['The function takes no arguments','Any number of arguments','One void argument','The function returns void'],0,'In C++ an empty parameter list means no parameters.'],
        'Which header declares `strlen`?': ['Which C++ header declares `std::strlen`?',['<cstring>','<string>','<cstdlib>','<cctype>'],0,'The C string functions are provided by the C++ <cstring> header in namespace std.'],
        'Which C standard introduced `//` comments?': ['Which C++ standard first standardized `//` comments?',['C++98','C++03','C++11','C++20'],0,'C++98 standardized // comments.'],
        'What does `restrict` promise in C?': ['Which statement about `restrict` in standard C++17 is correct?',['It is not a standard C++ keyword','It guarantees no aliasing','It means const','It means atomic'],0,'restrict is a C feature and is not part of standard C++17.'],
        'What does `_Noreturn` communicate in C11?': ['What does `[[noreturn]]` communicate in C++17?',['The function does not return to its caller','The function returns no value','The function is inline','The function is pure'],0,'The C++ noreturn attribute indicates the function does not return normally.'],
        'What does flexible array member allow?': ['Are C flexible array members standard in C++17?',['No','Yes, as in C','Only in classes','Only for static arrays'],0,'C++17 has no standard flexible array member feature.'],
        'What does effective type matter for?': ['Which language defines the effective-type rules used for allocated storage access?',['C','C++','Both identically','Neither'],0,'Effective type is a C object model concept; C++ uses different object lifetime/type-access rules.'],
        'In C17, may this code be relied on to print 1?': ['In C++17, may this code be relied on to print 1?',['No: signed overflow is undefined','Yes, modulo arithmetic','Yes, outputs 1','Only on 64-bit'],0,'Signed overflow is undefined in C++17 too; no output is guaranteed.'],
        'Is `i = i++ + 1;` valid portable C17?': ['In C++17, what happens in `i = i++ + 1;`?',['It is defined; i becomes its original value plus 1','Undefined behavior','i becomes its original value plus 2','It is implementation-defined'],0,'Since C++17, the right operand is sequenced before the assignment; the final value is the old value plus one.'],
        'What is the strict-aliasing-safe way to inspect an object representation in C?': ['In C++17, what may inspect an object representation through a character pointer?',['unsigned char','Any unrelated type','bool only','volatile int'],0,'C++ permits examining object representation through char, unsigned char, or std::byte.'],
        'Which C facility provides atomic integer operations?': ['Which C++17 type provides atomic integer operations?',['std::atomic<int>','volatile int','register int','restrict int'],0,'std::atomic provides atomic operations and synchronization in C++17.'],
        'Which standard introduced `_Generic`?': ['Which C++ standard first introduced lambda expressions?',['C++11','C++98','C++03','C++17'],0,'Lambda expressions were introduced in C++11.'],
        'What does a data race between C threads cause?': ['What does a data race between C++ threads cause?',['Undefined behavior','A guaranteed atomic result','A compile error','Implementation-defined output'],0,'Conflicting unsynchronized accesses to the same memory location cause undefined behavior in C++.'],
        'What does `realloc(p,n)` guarantee if it fails for nonzero n?': ['What does `std::realloc(p,n)` guarantee if it fails for nonzero n?',['Original p allocation remains valid','Original allocation is freed','p becomes null automatically','It throws'],0,'On failure realloc returns null and leaves the original allocation untouched.'],
        'What alignment does malloc provide?': ['What alignment does `std::malloc` provide in C++17?',['Alignment suitable for ordinary object types','Alignment for every over-aligned type','One-byte alignment only','No alignment guarantee'],0,'malloc is suitably aligned for types with fundamental alignment requirements.'],
        'What does `volatile` guarantee?': ['What does `volatile` guarantee in C++17?',['Observable accesses as specified for volatile objects','Atomicity','Thread safety','No optimization anywhere'],0,'volatile does not provide atomicity or thread synchronization.'],
        'What is the behavior of shifting a signed negative value right in C17?': ['In C++17, what is the result of right-shifting a negative signed integer?',['Implementation-defined','Always arithmetic shift','Undefined','Always zero'],0,'C++17 specifies this result as implementation-defined.'],
        'What is the result category of `sizeof`?': ['What is the type of a `sizeof` result in C++17?',['std::size_t','int','std::ptrdiff_t','void*'],0,'The result type is std::size_t, declared in the standard headers.'],
        'What does `enum` provide?': ['What does an unscoped `enum` provide in C++?',['Named enumeration constants','Dynamic strings','A heap object','A function pointer'],0,'Enumerations define named constants; C++ also supports scoped enum class.'],
        'What does `int * const p` mean?': ['In C++17, what does `int * const p` mean?',['p cannot point elsewhere; pointed int may change','Pointed int is const','Both p and int are const','p is a null pointer'],0,'The const qualifies the pointer object, not the pointed-to int.'],
        'What is the behavior of modifying a string literal in C?': ['In C++17, what happens in `char *p = "text";`?',['The program is ill-formed because a string literal is const','The literal changes','The behavior is unspecified','The assignment is valid and modifiable'],0,'C++ string literals have const char array type and cannot initialize char* without a diagnostic.'],
        'What must happen before using a pointer returned by malloc?': ['What is true about storage returned by `std::malloc` in C++17?',['It is uninitialized and may be null','It constructs a T object','It always succeeds','It returns unique_ptr'],0,'malloc obtains raw storage and does not run a C++ constructor; it can fail.'],
        'What is the type category of `3.0` in C?': ['What is the type of the floating literal `3.0` in C++17?',['double','float','int','long double'],0,'A floating literal without suffix has type double.'],
        'Is variable length array support required by every C17 implementation?': ['Are variable-length arrays part of standard C++17?',['No','Yes','Only as globals','Only with templates'],0,'Standard C++17 does not include C variable-length arrays.']
      };
      rows = rows.map(r=>replacements[r[1]] ? [r[0], ...replacements[r[1]]] : r);
    }
    return rows.map((r,i)=>({id:`${lang}-${level}-${i}`,language:lang,level,topic:r[0],question:r[1],options:r[2],answer:r[3],explanation:r[4],code:r[5]||''}));
  };
  return ['C','C++'].flatMap(language=>['Basic','Intermediate','Advanced'].flatMap(level=>make(language,level)));
})();
