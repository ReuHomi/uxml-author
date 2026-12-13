/*
 * GENERATED FILE — do not edit. Regenerate with `npm run build:core`.
 *
 * uxml-preview 0.9.0, bundled as an IIFE that leaves
 * globalThis.UxmlCore behind. Both consumers load this same file: the preview
 * HTML inlines it in a <script> tag, and the headless gate imports it.
 *
 * Not minified so that bumping the core produces a diff a person can read.
 * Identifiers are already mangled upstream (uxml-preview ships a mangled dist
 * with no sourcemaps), so this is as legible as the artifact gets here.
 */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/xmlchars/xml/1.0/ed5.js
  var require_ed5 = __commonJS({
    "node_modules/xmlchars/xml/1.0/ed5.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.CHAR = "	\n\r -\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
      exports.S = " 	\r\n";
      exports.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
      exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
      exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
      exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
      exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
      exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
      exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
      exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
      var TAB = 9;
      var NL = 10;
      var CR = 13;
      var SPACE = 32;
      exports.S_LIST = [SPACE, NL, CR, TAB];
      function isChar(c) {
        return c >= SPACE && c <= 55295 || c === NL || c === CR || c === TAB || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
      }
      exports.isChar = isChar;
      function isS(c) {
        return c === SPACE || c === NL || c === CR || c === TAB;
      }
      exports.isS = isS;
      function isNameStartChar(c) {
        return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
      }
      exports.isNameStartChar = isNameStartChar;
      function isNameChar(c) {
        return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
      }
      exports.isNameChar = isNameChar;
    }
  });

  // node_modules/xmlchars/xml/1.1/ed2.js
  var require_ed2 = __commonJS({
    "node_modules/xmlchars/xml/1.1/ed2.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.CHAR = "-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
      exports.RESTRICTED_CHAR = "-\b\v\f-\x7F-\x84\x86-\x9F";
      exports.S = " 	\r\n";
      exports.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
      exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
      exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
      exports.RESTRICTED_CHAR_RE = new RegExp("^[" + exports.RESTRICTED_CHAR + "]$", "u");
      exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
      exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
      exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
      exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
      exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
      var TAB = 9;
      var NL = 10;
      var CR = 13;
      var SPACE = 32;
      exports.S_LIST = [SPACE, NL, CR, TAB];
      function isChar(c) {
        return c >= 1 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
      }
      exports.isChar = isChar;
      function isRestrictedChar(c) {
        return c >= 1 && c <= 8 || c === 11 || c === 12 || c >= 14 && c <= 31 || c >= 127 && c <= 132 || c >= 134 && c <= 159;
      }
      exports.isRestrictedChar = isRestrictedChar;
      function isCharAndNotRestricted(c) {
        return c === 9 || c === 10 || c === 13 || c > 31 && c < 127 || c === 133 || c > 159 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
      }
      exports.isCharAndNotRestricted = isCharAndNotRestricted;
      function isS(c) {
        return c === SPACE || c === NL || c === CR || c === TAB;
      }
      exports.isS = isS;
      function isNameStartChar(c) {
        return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
      }
      exports.isNameStartChar = isNameStartChar;
      function isNameChar(c) {
        return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
      }
      exports.isNameChar = isNameChar;
    }
  });

  // node_modules/xmlchars/xmlns/1.0/ed3.js
  var require_ed3 = __commonJS({
    "node_modules/xmlchars/xmlns/1.0/ed3.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.NC_NAME_START_CHAR = "A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
      exports.NC_NAME_CHAR = "-" + exports.NC_NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
      exports.NC_NAME_START_CHAR_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "]$", "u");
      exports.NC_NAME_CHAR_RE = new RegExp("^[" + exports.NC_NAME_CHAR + "]$", "u");
      exports.NC_NAME_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "][" + exports.NC_NAME_CHAR + "]*$", "u");
      function isNCNameStartChar(c) {
        return c >= 65 && c <= 90 || c === 95 || c >= 97 && c <= 122 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8204 && c <= 8205 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
      }
      exports.isNCNameStartChar = isNCNameStartChar;
      function isNCNameChar(c) {
        return isNCNameStartChar(c) || (c === 45 || c === 46 || c >= 48 && c <= 57 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256);
      }
      exports.isNCNameChar = isNCNameChar;
    }
  });

  // node_modules/saxes/saxes.js
  var require_saxes = __commonJS({
    "node_modules/saxes/saxes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.SaxesParser = exports.EVENTS = void 0;
      var ed5 = require_ed5();
      var ed2 = require_ed2();
      var NSed3 = require_ed3();
      var isS = ed5.isS;
      var isChar10 = ed5.isChar;
      var isNameStartChar = ed5.isNameStartChar;
      var isNameChar = ed5.isNameChar;
      var S_LIST = ed5.S_LIST;
      var NAME_RE = ed5.NAME_RE;
      var isChar11 = ed2.isChar;
      var isNCNameStartChar = NSed3.isNCNameStartChar;
      var isNCNameChar = NSed3.isNCNameChar;
      var NC_NAME_RE = NSed3.NC_NAME_RE;
      var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
      var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
      var rootNS = {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
        __proto__: null,
        xml: XML_NAMESPACE,
        xmlns: XMLNS_NAMESPACE
      };
      var XML_ENTITIES = {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
        __proto__: null,
        amp: "&",
        gt: ">",
        lt: "<",
        quot: '"',
        apos: "'"
      };
      var EOC = -1;
      var NL_LIKE = -2;
      var S_BEGIN = 0;
      var S_BEGIN_WHITESPACE = 1;
      var S_DOCTYPE = 2;
      var S_DOCTYPE_QUOTE = 3;
      var S_DTD = 4;
      var S_DTD_QUOTED = 5;
      var S_DTD_OPEN_WAKA = 6;
      var S_DTD_OPEN_WAKA_BANG = 7;
      var S_DTD_COMMENT = 8;
      var S_DTD_COMMENT_ENDING = 9;
      var S_DTD_COMMENT_ENDED = 10;
      var S_DTD_PI = 11;
      var S_DTD_PI_ENDING = 12;
      var S_TEXT = 13;
      var S_ENTITY = 14;
      var S_OPEN_WAKA = 15;
      var S_OPEN_WAKA_BANG = 16;
      var S_COMMENT = 17;
      var S_COMMENT_ENDING = 18;
      var S_COMMENT_ENDED = 19;
      var S_CDATA = 20;
      var S_CDATA_ENDING = 21;
      var S_CDATA_ENDING_2 = 22;
      var S_PI_FIRST_CHAR = 23;
      var S_PI_REST = 24;
      var S_PI_BODY = 25;
      var S_PI_ENDING = 26;
      var S_XML_DECL_NAME_START = 27;
      var S_XML_DECL_NAME = 28;
      var S_XML_DECL_EQ = 29;
      var S_XML_DECL_VALUE_START = 30;
      var S_XML_DECL_VALUE = 31;
      var S_XML_DECL_SEPARATOR = 32;
      var S_XML_DECL_ENDING = 33;
      var S_OPEN_TAG = 34;
      var S_OPEN_TAG_SLASH = 35;
      var S_ATTRIB = 36;
      var S_ATTRIB_NAME = 37;
      var S_ATTRIB_NAME_SAW_WHITE = 38;
      var S_ATTRIB_VALUE = 39;
      var S_ATTRIB_VALUE_QUOTED = 40;
      var S_ATTRIB_VALUE_CLOSED = 41;
      var S_ATTRIB_VALUE_UNQUOTED = 42;
      var S_CLOSE_TAG = 43;
      var S_CLOSE_TAG_SAW_WHITE = 44;
      var TAB = 9;
      var NL = 10;
      var CR = 13;
      var SPACE = 32;
      var BANG = 33;
      var DQUOTE = 34;
      var AMP = 38;
      var SQUOTE = 39;
      var MINUS = 45;
      var FORWARD_SLASH = 47;
      var SEMICOLON = 59;
      var LESS = 60;
      var EQUAL = 61;
      var GREATER = 62;
      var QUESTION = 63;
      var OPEN_BRACKET = 91;
      var CLOSE_BRACKET = 93;
      var NEL = 133;
      var LS = 8232;
      var isQuote = (c) => c === DQUOTE || c === SQUOTE;
      var QUOTES = [DQUOTE, SQUOTE];
      var DOCTYPE_TERMINATOR = [...QUOTES, OPEN_BRACKET, GREATER];
      var DTD_TERMINATOR = [...QUOTES, LESS, CLOSE_BRACKET];
      var XML_DECL_NAME_TERMINATOR = [EQUAL, QUESTION, ...S_LIST];
      var ATTRIB_VALUE_UNQUOTED_TERMINATOR = [...S_LIST, GREATER, AMP, LESS];
      function nsPairCheck(parser, prefix, uri) {
        switch (prefix) {
          case "xml":
            if (uri !== XML_NAMESPACE) {
              parser.fail(`xml prefix must be bound to ${XML_NAMESPACE}.`);
            }
            break;
          case "xmlns":
            if (uri !== XMLNS_NAMESPACE) {
              parser.fail(`xmlns prefix must be bound to ${XMLNS_NAMESPACE}.`);
            }
            break;
          default:
        }
        switch (uri) {
          case XMLNS_NAMESPACE:
            parser.fail(prefix === "" ? `the default namespace may not be set to ${uri}.` : `may not assign a prefix (even "xmlns") to the URI ${XMLNS_NAMESPACE}.`);
            break;
          case XML_NAMESPACE:
            switch (prefix) {
              case "xml":
                break;
              case "":
                parser.fail(`the default namespace may not be set to ${uri}.`);
                break;
              default:
                parser.fail("may not assign the xml namespace to another prefix.");
            }
            break;
          default:
        }
      }
      function nsMappingCheck(parser, mapping) {
        for (const local of Object.keys(mapping)) {
          nsPairCheck(parser, local, mapping[local]);
        }
      }
      var isNCName = (name) => NC_NAME_RE.test(name);
      var isName = (name) => NAME_RE.test(name);
      var FORBIDDEN_START = 0;
      var FORBIDDEN_BRACKET = 1;
      var FORBIDDEN_BRACKET_BRACKET = 2;
      exports.EVENTS = [
        "xmldecl",
        "text",
        "processinginstruction",
        "doctype",
        "comment",
        "opentagstart",
        "attribute",
        "opentag",
        "closetag",
        "cdata",
        "error",
        "end",
        "ready"
      ];
      var EVENT_NAME_TO_HANDLER_NAME = {
        xmldecl: "xmldeclHandler",
        text: "textHandler",
        processinginstruction: "piHandler",
        doctype: "doctypeHandler",
        comment: "commentHandler",
        opentagstart: "openTagStartHandler",
        attribute: "attributeHandler",
        opentag: "openTagHandler",
        closetag: "closeTagHandler",
        cdata: "cdataHandler",
        error: "errorHandler",
        end: "endHandler",
        ready: "readyHandler"
      };
      var SaxesParser = class {
        /**
         * @param opt The parser options.
         */
        constructor(opt) {
          this.opt = opt !== null && opt !== void 0 ? opt : {};
          this.fragmentOpt = !!this.opt.fragment;
          const xmlnsOpt = this.xmlnsOpt = !!this.opt.xmlns;
          this.trackPosition = this.opt.position !== false;
          this.fileName = this.opt.fileName;
          if (xmlnsOpt) {
            this.nameStartCheck = isNCNameStartChar;
            this.nameCheck = isNCNameChar;
            this.isName = isNCName;
            this.processAttribs = this.processAttribsNS;
            this.pushAttrib = this.pushAttribNS;
            this.ns = Object.assign({ __proto__: null }, rootNS);
            const additional = this.opt.additionalNamespaces;
            if (additional != null) {
              nsMappingCheck(this, additional);
              Object.assign(this.ns, additional);
            }
          } else {
            this.nameStartCheck = isNameStartChar;
            this.nameCheck = isNameChar;
            this.isName = isName;
            this.processAttribs = this.processAttribsPlain;
            this.pushAttrib = this.pushAttribPlain;
          }
          this.stateTable = [
            /* eslint-disable @typescript-eslint/unbound-method */
            this.sBegin,
            this.sBeginWhitespace,
            this.sDoctype,
            this.sDoctypeQuote,
            this.sDTD,
            this.sDTDQuoted,
            this.sDTDOpenWaka,
            this.sDTDOpenWakaBang,
            this.sDTDComment,
            this.sDTDCommentEnding,
            this.sDTDCommentEnded,
            this.sDTDPI,
            this.sDTDPIEnding,
            this.sText,
            this.sEntity,
            this.sOpenWaka,
            this.sOpenWakaBang,
            this.sComment,
            this.sCommentEnding,
            this.sCommentEnded,
            this.sCData,
            this.sCDataEnding,
            this.sCDataEnding2,
            this.sPIFirstChar,
            this.sPIRest,
            this.sPIBody,
            this.sPIEnding,
            this.sXMLDeclNameStart,
            this.sXMLDeclName,
            this.sXMLDeclEq,
            this.sXMLDeclValueStart,
            this.sXMLDeclValue,
            this.sXMLDeclSeparator,
            this.sXMLDeclEnding,
            this.sOpenTag,
            this.sOpenTagSlash,
            this.sAttrib,
            this.sAttribName,
            this.sAttribNameSawWhite,
            this.sAttribValue,
            this.sAttribValueQuoted,
            this.sAttribValueClosed,
            this.sAttribValueUnquoted,
            this.sCloseTag,
            this.sCloseTagSawWhite
            /* eslint-enable @typescript-eslint/unbound-method */
          ];
          this._init();
        }
        /**
         * Indicates whether or not the parser is closed. If ``true``, wait for
         * the ``ready`` event to write again.
         */
        get closed() {
          return this._closed;
        }
        _init() {
          var _a;
          this.openWakaBang = "";
          this.text = "";
          this.name = "";
          this.piTarget = "";
          this.entity = "";
          this.q = null;
          this.tags = [];
          this.tag = null;
          this.topNS = null;
          this.chunk = "";
          this.chunkPosition = 0;
          this.i = 0;
          this.prevI = 0;
          this.carriedFromPrevious = void 0;
          this.forbiddenState = FORBIDDEN_START;
          this.attribList = [];
          const { fragmentOpt } = this;
          this.state = fragmentOpt ? S_TEXT : S_BEGIN;
          this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = fragmentOpt;
          this.xmlDeclPossible = !fragmentOpt;
          this.xmlDeclExpects = ["version"];
          this.entityReturnState = void 0;
          let { defaultXMLVersion } = this.opt;
          if (defaultXMLVersion === void 0) {
            if (this.opt.forceXMLVersion === true) {
              throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
            }
            defaultXMLVersion = "1.0";
          }
          this.setXMLVersion(defaultXMLVersion);
          this.positionAtNewLine = 0;
          this.doctype = false;
          this._closed = false;
          this.xmlDecl = {
            version: void 0,
            encoding: void 0,
            standalone: void 0
          };
          this.line = 1;
          this.column = 0;
          this.ENTITIES = Object.create(XML_ENTITIES);
          (_a = this.readyHandler) === null || _a === void 0 ? void 0 : _a.call(this);
        }
        /**
         * The stream position the parser is currently looking at. This field is
         * zero-based.
         *
         * This field is not based on counting Unicode characters but is to be
         * interpreted as a plain index into a JavaScript string.
         */
        get position() {
          return this.chunkPosition + this.i;
        }
        /**
         * The column number of the next character to be read by the parser.  *
         * This field is zero-based. (The first column in a line is 0.)
         *
         * This field reports the index at which the next character would be in the
         * line if the line were represented as a JavaScript string.  Note that this
         * *can* be different to a count based on the number of *Unicode characters*
         * due to how JavaScript handles astral plane characters.
         *
         * See [[column]] for a number that corresponds to a count of Unicode
         * characters.
         */
        get columnIndex() {
          return this.position - this.positionAtNewLine;
        }
        /**
         * Set an event listener on an event. The parser supports one handler per
         * event type. If you try to set an event handler over an existing handler,
         * the old handler is silently overwritten.
         *
         * @param name The event to listen to.
         *
         * @param handler The handler to set.
         */
        on(name, handler) {
          this[EVENT_NAME_TO_HANDLER_NAME[name]] = handler;
        }
        /**
         * Unset an event handler.
         *
         * @parma name The event to stop listening to.
         */
        off(name) {
          this[EVENT_NAME_TO_HANDLER_NAME[name]] = void 0;
        }
        /**
         * Make an error object. The error object will have a message that contains
         * the ``fileName`` option passed at the creation of the parser. If position
         * tracking was turned on, it will also have line and column number
         * information.
         *
         * @param message The message describing the error to report.
         *
         * @returns An error object with a properly formatted message.
         */
        makeError(message) {
          var _a;
          let msg = (_a = this.fileName) !== null && _a !== void 0 ? _a : "";
          if (this.trackPosition) {
            if (msg.length > 0) {
              msg += ":";
            }
            msg += `${this.line}:${this.column}`;
          }
          if (msg.length > 0) {
            msg += ": ";
          }
          return new Error(msg + message);
        }
        /**
         * Report a parsing error. This method is made public so that client code may
         * check for issues that are outside the scope of this project and can report
         * errors.
         *
         * @param message The error to report.
         *
         * @returns this
         */
        fail(message) {
          const err = this.makeError(message);
          const handler = this.errorHandler;
          if (handler === void 0) {
            throw err;
          } else {
            handler(err);
          }
          return this;
        }
        /**
         * Write a XML data to the parser.
         *
         * @param chunk The XML data to write.
         *
         * @returns this
         */
        // We do need object for the type here. Yes, it often causes problems
        // but not in this case.
        write(chunk) {
          if (this.closed) {
            return this.fail("cannot write after close; assign an onready handler.");
          }
          let end = false;
          if (chunk === null) {
            end = true;
            chunk = "";
          } else if (typeof chunk === "object") {
            chunk = chunk.toString();
          }
          if (this.carriedFromPrevious !== void 0) {
            chunk = `${this.carriedFromPrevious}${chunk}`;
            this.carriedFromPrevious = void 0;
          }
          let limit = chunk.length;
          const lastCode = chunk.charCodeAt(limit - 1);
          if (!end && // A trailing CR or surrogate must be carried over to the next
          // chunk.
          (lastCode === CR || lastCode >= 55296 && lastCode <= 56319)) {
            this.carriedFromPrevious = chunk[limit - 1];
            limit--;
            chunk = chunk.slice(0, limit);
          }
          const { stateTable } = this;
          this.chunk = chunk;
          this.i = 0;
          while (this.i < limit) {
            stateTable[this.state].call(this);
          }
          this.chunkPosition += limit;
          return end ? this.end() : this;
        }
        /**
         * Close the current stream. Perform final well-formedness checks and reset
         * the parser tstate.
         *
         * @returns this
         */
        close() {
          return this.write(null);
        }
        /**
         * Get a single code point out of the current chunk. This updates the current
         * position if we do position tracking.
         *
         * This is the algorithm to use for XML 1.0.
         *
         * @returns The character read.
         */
        getCode10() {
          const { chunk, i } = this;
          this.prevI = i;
          this.i = i + 1;
          if (i >= chunk.length) {
            return EOC;
          }
          const code = chunk.charCodeAt(i);
          this.column++;
          if (code < 55296) {
            if (code >= SPACE || code === TAB) {
              return code;
            }
            switch (code) {
              case NL:
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL;
              case CR:
                if (chunk.charCodeAt(i + 1) === NL) {
                  this.i = i + 2;
                }
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL_LIKE;
              default:
                this.fail("disallowed character.");
                return code;
            }
          }
          if (code > 56319) {
            if (!(code >= 57344 && code <= 65533)) {
              this.fail("disallowed character.");
            }
            return code;
          }
          const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
          this.i = i + 2;
          if (final > 1114111) {
            this.fail("disallowed character.");
          }
          return final;
        }
        /**
         * Get a single code point out of the current chunk. This updates the current
         * position if we do position tracking.
         *
         * This is the algorithm to use for XML 1.1.
         *
         * @returns {number} The character read.
         */
        getCode11() {
          const { chunk, i } = this;
          this.prevI = i;
          this.i = i + 1;
          if (i >= chunk.length) {
            return EOC;
          }
          const code = chunk.charCodeAt(i);
          this.column++;
          if (code < 55296) {
            if (code > 31 && code < 127 || code > 159 && code !== LS || code === TAB) {
              return code;
            }
            switch (code) {
              case NL:
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL;
              case CR: {
                const next = chunk.charCodeAt(i + 1);
                if (next === NL || next === NEL) {
                  this.i = i + 2;
                }
              }
              /* yes, fall through */
              case NEL:
              // 0x85
              case LS:
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL_LIKE;
              default:
                this.fail("disallowed character.");
                return code;
            }
          }
          if (code > 56319) {
            if (!(code >= 57344 && code <= 65533)) {
              this.fail("disallowed character.");
            }
            return code;
          }
          const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i + 1) - 56320);
          this.i = i + 2;
          if (final > 1114111) {
            this.fail("disallowed character.");
          }
          return final;
        }
        /**
         * Like ``getCode`` but with the return value normalized so that ``NL`` is
         * returned for ``NL_LIKE``.
         */
        getCodeNorm() {
          const c = this.getCode();
          return c === NL_LIKE ? NL : c;
        }
        unget() {
          this.i = this.prevI;
          this.column--;
        }
        /**
         * Capture characters into a buffer until encountering one of a set of
         * characters.
         *
         * @param chars An array of codepoints. Encountering a character in the array
         * ends the capture. (``chars`` may safely contain ``NL``.)
         *
         * @return The character code that made the capture end, or ``EOC`` if we hit
         * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
         * instead.
         */
        captureTo(chars) {
          let { i: start } = this;
          const { chunk } = this;
          while (true) {
            const c = this.getCode();
            const isNLLike = c === NL_LIKE;
            const final = isNLLike ? NL : c;
            if (final === EOC || chars.includes(final)) {
              this.text += chunk.slice(start, this.prevI);
              return final;
            }
            if (isNLLike) {
              this.text += `${chunk.slice(start, this.prevI)}
`;
              start = this.i;
            }
          }
        }
        /**
         * Capture characters into a buffer until encountering a character.
         *
         * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
         * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
         *
         * @return ``true`` if we ran into the character. Otherwise, we ran into the
         * end of the current chunk.
         */
        captureToChar(char) {
          let { i: start } = this;
          const { chunk } = this;
          while (true) {
            let c = this.getCode();
            switch (c) {
              case NL_LIKE:
                this.text += `${chunk.slice(start, this.prevI)}
`;
                start = this.i;
                c = NL;
                break;
              case EOC:
                this.text += chunk.slice(start);
                return false;
              default:
            }
            if (c === char) {
              this.text += chunk.slice(start, this.prevI);
              return true;
            }
          }
        }
        /**
         * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
         * this parser.
         *
         * @return The character code that made the test fail, or ``EOC`` if we hit
         * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
         * instead.
         */
        captureNameChars() {
          const { chunk, i: start } = this;
          while (true) {
            const c = this.getCode();
            if (c === EOC) {
              this.name += chunk.slice(start);
              return EOC;
            }
            if (!isNameChar(c)) {
              this.name += chunk.slice(start, this.prevI);
              return c === NL_LIKE ? NL : c;
            }
          }
        }
        /**
         * Skip white spaces.
         *
         * @return The character that ended the skip, or ``EOC`` if we hit
         * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
         * instead.
         */
        skipSpaces() {
          while (true) {
            const c = this.getCodeNorm();
            if (c === EOC || !isS(c)) {
              return c;
            }
          }
        }
        setXMLVersion(version) {
          this.currentXMLVersion = version;
          if (version === "1.0") {
            this.isChar = isChar10;
            this.getCode = this.getCode10;
          } else {
            this.isChar = isChar11;
            this.getCode = this.getCode11;
          }
        }
        // STATE ENGINE METHODS
        // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
        // to be sure never to come back to this state later.
        sBegin() {
          if (this.chunk.charCodeAt(0) === 65279) {
            this.i++;
            this.column++;
          }
          this.state = S_BEGIN_WHITESPACE;
        }
        sBeginWhitespace() {
          const iBefore = this.i;
          const c = this.skipSpaces();
          if (this.prevI !== iBefore) {
            this.xmlDeclPossible = false;
          }
          switch (c) {
            case LESS:
              this.state = S_OPEN_WAKA;
              if (this.text.length !== 0) {
                throw new Error("no-empty text at start");
              }
              break;
            case EOC:
              break;
            default:
              this.unget();
              this.state = S_TEXT;
              this.xmlDeclPossible = false;
          }
        }
        sDoctype() {
          var _a;
          const c = this.captureTo(DOCTYPE_TERMINATOR);
          switch (c) {
            case GREATER: {
              (_a = this.doctypeHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.text);
              this.text = "";
              this.state = S_TEXT;
              this.doctype = true;
              break;
            }
            case EOC:
              break;
            default:
              this.text += String.fromCodePoint(c);
              if (c === OPEN_BRACKET) {
                this.state = S_DTD;
              } else if (isQuote(c)) {
                this.state = S_DOCTYPE_QUOTE;
                this.q = c;
              }
          }
        }
        sDoctypeQuote() {
          const q = this.q;
          if (this.captureToChar(q)) {
            this.text += String.fromCodePoint(q);
            this.q = null;
            this.state = S_DOCTYPE;
          }
        }
        sDTD() {
          const c = this.captureTo(DTD_TERMINATOR);
          if (c === EOC) {
            return;
          }
          this.text += String.fromCodePoint(c);
          if (c === CLOSE_BRACKET) {
            this.state = S_DOCTYPE;
          } else if (c === LESS) {
            this.state = S_DTD_OPEN_WAKA;
          } else if (isQuote(c)) {
            this.state = S_DTD_QUOTED;
            this.q = c;
          }
        }
        sDTDQuoted() {
          const q = this.q;
          if (this.captureToChar(q)) {
            this.text += String.fromCodePoint(q);
            this.state = S_DTD;
            this.q = null;
          }
        }
        sDTDOpenWaka() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          switch (c) {
            case BANG:
              this.state = S_DTD_OPEN_WAKA_BANG;
              this.openWakaBang = "";
              break;
            case QUESTION:
              this.state = S_DTD_PI;
              break;
            default:
              this.state = S_DTD;
          }
        }
        sDTDOpenWakaBang() {
          const char = String.fromCodePoint(this.getCodeNorm());
          const owb = this.openWakaBang += char;
          this.text += char;
          if (owb !== "-") {
            this.state = owb === "--" ? S_DTD_COMMENT : S_DTD;
            this.openWakaBang = "";
          }
        }
        sDTDComment() {
          if (this.captureToChar(MINUS)) {
            this.text += "-";
            this.state = S_DTD_COMMENT_ENDING;
          }
        }
        sDTDCommentEnding() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          this.state = c === MINUS ? S_DTD_COMMENT_ENDED : S_DTD_COMMENT;
        }
        sDTDCommentEnded() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          if (c === GREATER) {
            this.state = S_DTD;
          } else {
            this.fail("malformed comment.");
            this.state = S_DTD_COMMENT;
          }
        }
        sDTDPI() {
          if (this.captureToChar(QUESTION)) {
            this.text += "?";
            this.state = S_DTD_PI_ENDING;
          }
        }
        sDTDPIEnding() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          if (c === GREATER) {
            this.state = S_DTD;
          }
        }
        sText() {
          if (this.tags.length !== 0) {
            this.handleTextInRoot();
          } else {
            this.handleTextOutsideRoot();
          }
        }
        sEntity() {
          let { i: start } = this;
          const { chunk } = this;
          loop:
            while (true) {
              switch (this.getCode()) {
                case NL_LIKE:
                  this.entity += `${chunk.slice(start, this.prevI)}
`;
                  start = this.i;
                  break;
                case SEMICOLON: {
                  const { entityReturnState } = this;
                  const entity = this.entity + chunk.slice(start, this.prevI);
                  this.state = entityReturnState;
                  let parsed;
                  if (entity === "") {
                    this.fail("empty entity name.");
                    parsed = "&;";
                  } else {
                    parsed = this.parseEntity(entity);
                    this.entity = "";
                  }
                  if (entityReturnState !== S_TEXT || this.textHandler !== void 0) {
                    this.text += parsed;
                  }
                  break loop;
                }
                case EOC:
                  this.entity += chunk.slice(start);
                  break loop;
                default:
              }
            }
        }
        sOpenWaka() {
          const c = this.getCode();
          if (isNameStartChar(c)) {
            this.state = S_OPEN_TAG;
            this.unget();
            this.xmlDeclPossible = false;
          } else {
            switch (c) {
              case FORWARD_SLASH:
                this.state = S_CLOSE_TAG;
                this.xmlDeclPossible = false;
                break;
              case BANG:
                this.state = S_OPEN_WAKA_BANG;
                this.openWakaBang = "";
                this.xmlDeclPossible = false;
                break;
              case QUESTION:
                this.state = S_PI_FIRST_CHAR;
                break;
              default:
                this.fail("disallowed character in tag name");
                this.state = S_TEXT;
                this.xmlDeclPossible = false;
            }
          }
        }
        sOpenWakaBang() {
          this.openWakaBang += String.fromCodePoint(this.getCodeNorm());
          switch (this.openWakaBang) {
            case "[CDATA[":
              if (!this.sawRoot && !this.reportedTextBeforeRoot) {
                this.fail("text data outside of root node.");
                this.reportedTextBeforeRoot = true;
              }
              if (this.closedRoot && !this.reportedTextAfterRoot) {
                this.fail("text data outside of root node.");
                this.reportedTextAfterRoot = true;
              }
              this.state = S_CDATA;
              this.openWakaBang = "";
              break;
            case "--":
              this.state = S_COMMENT;
              this.openWakaBang = "";
              break;
            case "DOCTYPE":
              this.state = S_DOCTYPE;
              if (this.doctype || this.sawRoot) {
                this.fail("inappropriately located doctype declaration.");
              }
              this.openWakaBang = "";
              break;
            default:
              if (this.openWakaBang.length >= 7) {
                this.fail("incorrect syntax.");
              }
          }
        }
        sComment() {
          if (this.captureToChar(MINUS)) {
            this.state = S_COMMENT_ENDING;
          }
        }
        sCommentEnding() {
          var _a;
          const c = this.getCodeNorm();
          if (c === MINUS) {
            this.state = S_COMMENT_ENDED;
            (_a = this.commentHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.text);
            this.text = "";
          } else {
            this.text += `-${String.fromCodePoint(c)}`;
            this.state = S_COMMENT;
          }
        }
        sCommentEnded() {
          const c = this.getCodeNorm();
          if (c !== GREATER) {
            this.fail("malformed comment.");
            this.text += `--${String.fromCodePoint(c)}`;
            this.state = S_COMMENT;
          } else {
            this.state = S_TEXT;
          }
        }
        sCData() {
          if (this.captureToChar(CLOSE_BRACKET)) {
            this.state = S_CDATA_ENDING;
          }
        }
        sCDataEnding() {
          const c = this.getCodeNorm();
          if (c === CLOSE_BRACKET) {
            this.state = S_CDATA_ENDING_2;
          } else {
            this.text += `]${String.fromCodePoint(c)}`;
            this.state = S_CDATA;
          }
        }
        sCDataEnding2() {
          var _a;
          const c = this.getCodeNorm();
          switch (c) {
            case GREATER: {
              (_a = this.cdataHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.text);
              this.text = "";
              this.state = S_TEXT;
              break;
            }
            case CLOSE_BRACKET:
              this.text += "]";
              break;
            default:
              this.text += `]]${String.fromCodePoint(c)}`;
              this.state = S_CDATA;
          }
        }
        // We need this separate state to check the first character fo the pi target
        // with this.nameStartCheck which allows less characters than this.nameCheck.
        sPIFirstChar() {
          const c = this.getCodeNorm();
          if (this.nameStartCheck(c)) {
            this.piTarget += String.fromCodePoint(c);
            this.state = S_PI_REST;
          } else if (c === QUESTION || isS(c)) {
            this.fail("processing instruction without a target.");
            this.state = c === QUESTION ? S_PI_ENDING : S_PI_BODY;
          } else {
            this.fail("disallowed character in processing instruction name.");
            this.piTarget += String.fromCodePoint(c);
            this.state = S_PI_REST;
          }
        }
        sPIRest() {
          const { chunk, i: start } = this;
          while (true) {
            const c = this.getCodeNorm();
            if (c === EOC) {
              this.piTarget += chunk.slice(start);
              return;
            }
            if (!this.nameCheck(c)) {
              this.piTarget += chunk.slice(start, this.prevI);
              const isQuestion = c === QUESTION;
              if (isQuestion || isS(c)) {
                if (this.piTarget === "xml") {
                  if (!this.xmlDeclPossible) {
                    this.fail("an XML declaration must be at the start of the document.");
                  }
                  this.state = isQuestion ? S_XML_DECL_ENDING : S_XML_DECL_NAME_START;
                } else {
                  this.state = isQuestion ? S_PI_ENDING : S_PI_BODY;
                }
              } else {
                this.fail("disallowed character in processing instruction name.");
                this.piTarget += String.fromCodePoint(c);
              }
              break;
            }
          }
        }
        sPIBody() {
          if (this.text.length === 0) {
            const c = this.getCodeNorm();
            if (c === QUESTION) {
              this.state = S_PI_ENDING;
            } else if (!isS(c)) {
              this.text = String.fromCodePoint(c);
            }
          } else if (this.captureToChar(QUESTION)) {
            this.state = S_PI_ENDING;
          }
        }
        sPIEnding() {
          var _a;
          const c = this.getCodeNorm();
          if (c === GREATER) {
            const { piTarget } = this;
            if (piTarget.toLowerCase() === "xml") {
              this.fail("the XML declaration must appear at the start of the document.");
            }
            (_a = this.piHandler) === null || _a === void 0 ? void 0 : _a.call(this, {
              target: piTarget,
              body: this.text
            });
            this.piTarget = this.text = "";
            this.state = S_TEXT;
          } else if (c === QUESTION) {
            this.text += "?";
          } else {
            this.text += `?${String.fromCodePoint(c)}`;
            this.state = S_PI_BODY;
          }
          this.xmlDeclPossible = false;
        }
        sXMLDeclNameStart() {
          const c = this.skipSpaces();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            return;
          }
          if (c !== EOC) {
            this.state = S_XML_DECL_NAME;
            this.name = String.fromCodePoint(c);
          }
        }
        sXMLDeclName() {
          const c = this.captureTo(XML_DECL_NAME_TERMINATOR);
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.name += this.text;
            this.text = "";
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (!(isS(c) || c === EQUAL)) {
            return;
          }
          this.name += this.text;
          this.text = "";
          if (!this.xmlDeclExpects.includes(this.name)) {
            switch (this.name.length) {
              case 0:
                this.fail("did not expect any more name/value pairs.");
                break;
              case 1:
                this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
                break;
              default:
                this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
            }
          }
          this.state = c === EQUAL ? S_XML_DECL_VALUE_START : S_XML_DECL_EQ;
        }
        sXMLDeclEq() {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (isS(c)) {
            return;
          }
          if (c !== EQUAL) {
            this.fail("value required.");
          }
          this.state = S_XML_DECL_VALUE_START;
        }
        sXMLDeclValueStart() {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (isS(c)) {
            return;
          }
          if (!isQuote(c)) {
            this.fail("value must be quoted.");
            this.q = SPACE;
          } else {
            this.q = c;
          }
          this.state = S_XML_DECL_VALUE;
        }
        sXMLDeclValue() {
          const c = this.captureTo([this.q, QUESTION]);
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.text = "";
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (c === EOC) {
            return;
          }
          const value = this.text;
          this.text = "";
          switch (this.name) {
            case "version": {
              this.xmlDeclExpects = ["encoding", "standalone"];
              const version = value;
              this.xmlDecl.version = version;
              if (!/^1\.[0-9]+$/.test(version)) {
                this.fail("version number must match /^1\\.[0-9]+$/.");
              } else if (!this.opt.forceXMLVersion) {
                this.setXMLVersion(version);
              }
              break;
            }
            case "encoding":
              if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(value)) {
                this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.");
              }
              this.xmlDeclExpects = ["standalone"];
              this.xmlDecl.encoding = value;
              break;
            case "standalone":
              if (value !== "yes" && value !== "no") {
                this.fail('standalone value must match "yes" or "no".');
              }
              this.xmlDeclExpects = [];
              this.xmlDecl.standalone = value;
              break;
            default:
          }
          this.name = "";
          this.state = S_XML_DECL_SEPARATOR;
        }
        sXMLDeclSeparator() {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            return;
          }
          if (!isS(c)) {
            this.fail("whitespace required.");
            this.unget();
          }
          this.state = S_XML_DECL_NAME_START;
        }
        sXMLDeclEnding() {
          var _a;
          const c = this.getCodeNorm();
          if (c === GREATER) {
            if (this.piTarget !== "xml") {
              this.fail("processing instructions are not allowed before root.");
            } else if (this.name !== "version" && this.xmlDeclExpects.includes("version")) {
              this.fail("XML declaration must contain a version.");
            }
            (_a = this.xmldeclHandler) === null || _a === void 0 ? void 0 : _a.call(this, this.xmlDecl);
            this.name = "";
            this.piTarget = this.text = "";
            this.state = S_TEXT;
          } else {
            this.fail("The character ? is disallowed anywhere in XML declarations.");
          }
          this.xmlDeclPossible = false;
        }
        sOpenTag() {
          var _a;
          const c = this.captureNameChars();
          if (c === EOC) {
            return;
          }
          const tag = this.tag = {
            name: this.name,
            attributes: /* @__PURE__ */ Object.create(null)
          };
          this.name = "";
          if (this.xmlnsOpt) {
            this.topNS = tag.ns = /* @__PURE__ */ Object.create(null);
          }
          (_a = this.openTagStartHandler) === null || _a === void 0 ? void 0 : _a.call(this, tag);
          this.sawRoot = true;
          if (!this.fragmentOpt && this.closedRoot) {
            this.fail("documents may contain only one root.");
          }
          switch (c) {
            case GREATER:
              this.openTag();
              break;
            case FORWARD_SLASH:
              this.state = S_OPEN_TAG_SLASH;
              break;
            default:
              if (!isS(c)) {
                this.fail("disallowed character in tag name.");
              }
              this.state = S_ATTRIB;
          }
        }
        sOpenTagSlash() {
          if (this.getCode() === GREATER) {
            this.openSelfClosingTag();
          } else {
            this.fail("forward-slash in opening tag not followed by >.");
            this.state = S_ATTRIB;
          }
        }
        sAttrib() {
          const c = this.skipSpaces();
          if (c === EOC) {
            return;
          }
          if (isNameStartChar(c)) {
            this.unget();
            this.state = S_ATTRIB_NAME;
          } else if (c === GREATER) {
            this.openTag();
          } else if (c === FORWARD_SLASH) {
            this.state = S_OPEN_TAG_SLASH;
          } else {
            this.fail("disallowed character in attribute name.");
          }
        }
        sAttribName() {
          const c = this.captureNameChars();
          if (c === EQUAL) {
            this.state = S_ATTRIB_VALUE;
          } else if (isS(c)) {
            this.state = S_ATTRIB_NAME_SAW_WHITE;
          } else if (c === GREATER) {
            this.fail("attribute without value.");
            this.pushAttrib(this.name, this.name);
            this.name = this.text = "";
            this.openTag();
          } else if (c !== EOC) {
            this.fail("disallowed character in attribute name.");
          }
        }
        sAttribNameSawWhite() {
          const c = this.skipSpaces();
          switch (c) {
            case EOC:
              return;
            case EQUAL:
              this.state = S_ATTRIB_VALUE;
              break;
            default:
              this.fail("attribute without value.");
              this.text = "";
              this.name = "";
              if (c === GREATER) {
                this.openTag();
              } else if (isNameStartChar(c)) {
                this.unget();
                this.state = S_ATTRIB_NAME;
              } else {
                this.fail("disallowed character in attribute name.");
                this.state = S_ATTRIB;
              }
          }
        }
        sAttribValue() {
          const c = this.getCodeNorm();
          if (isQuote(c)) {
            this.q = c;
            this.state = S_ATTRIB_VALUE_QUOTED;
          } else if (!isS(c)) {
            this.fail("unquoted attribute value.");
            this.state = S_ATTRIB_VALUE_UNQUOTED;
            this.unget();
          }
        }
        sAttribValueQuoted() {
          const { q, chunk } = this;
          let { i: start } = this;
          while (true) {
            switch (this.getCode()) {
              case q:
                this.pushAttrib(this.name, this.text + chunk.slice(start, this.prevI));
                this.name = this.text = "";
                this.q = null;
                this.state = S_ATTRIB_VALUE_CLOSED;
                return;
              case AMP:
                this.text += chunk.slice(start, this.prevI);
                this.state = S_ENTITY;
                this.entityReturnState = S_ATTRIB_VALUE_QUOTED;
                return;
              case NL:
              case NL_LIKE:
              case TAB:
                this.text += `${chunk.slice(start, this.prevI)} `;
                start = this.i;
                break;
              case LESS:
                this.text += chunk.slice(start, this.prevI);
                this.fail("disallowed character.");
                return;
              case EOC:
                this.text += chunk.slice(start);
                return;
              default:
            }
          }
        }
        sAttribValueClosed() {
          const c = this.getCodeNorm();
          if (isS(c)) {
            this.state = S_ATTRIB;
          } else if (c === GREATER) {
            this.openTag();
          } else if (c === FORWARD_SLASH) {
            this.state = S_OPEN_TAG_SLASH;
          } else if (isNameStartChar(c)) {
            this.fail("no whitespace between attributes.");
            this.unget();
            this.state = S_ATTRIB_NAME;
          } else {
            this.fail("disallowed character in attribute name.");
          }
        }
        sAttribValueUnquoted() {
          const c = this.captureTo(ATTRIB_VALUE_UNQUOTED_TERMINATOR);
          switch (c) {
            case AMP:
              this.state = S_ENTITY;
              this.entityReturnState = S_ATTRIB_VALUE_UNQUOTED;
              break;
            case LESS:
              this.fail("disallowed character.");
              break;
            case EOC:
              break;
            default:
              if (this.text.includes("]]>")) {
                this.fail('the string "]]>" is disallowed in char data.');
              }
              this.pushAttrib(this.name, this.text);
              this.name = this.text = "";
              if (c === GREATER) {
                this.openTag();
              } else {
                this.state = S_ATTRIB;
              }
          }
        }
        sCloseTag() {
          const c = this.captureNameChars();
          if (c === GREATER) {
            this.closeTag();
          } else if (isS(c)) {
            this.state = S_CLOSE_TAG_SAW_WHITE;
          } else if (c !== EOC) {
            this.fail("disallowed character in closing tag.");
          }
        }
        sCloseTagSawWhite() {
          switch (this.skipSpaces()) {
            case GREATER:
              this.closeTag();
              break;
            case EOC:
              break;
            default:
              this.fail("disallowed character in closing tag.");
          }
        }
        // END OF STATE ENGINE METHODS
        handleTextInRoot() {
          let { i: start, forbiddenState } = this;
          const { chunk, textHandler: handler } = this;
          scanLoop:
            while (true) {
              switch (this.getCode()) {
                case LESS: {
                  this.state = S_OPEN_WAKA;
                  if (handler !== void 0) {
                    const { text } = this;
                    const slice = chunk.slice(start, this.prevI);
                    if (text.length !== 0) {
                      handler(text + slice);
                      this.text = "";
                    } else if (slice.length !== 0) {
                      handler(slice);
                    }
                  }
                  forbiddenState = FORBIDDEN_START;
                  break scanLoop;
                }
                case AMP:
                  this.state = S_ENTITY;
                  this.entityReturnState = S_TEXT;
                  if (handler !== void 0) {
                    this.text += chunk.slice(start, this.prevI);
                  }
                  forbiddenState = FORBIDDEN_START;
                  break scanLoop;
                case CLOSE_BRACKET:
                  switch (forbiddenState) {
                    case FORBIDDEN_START:
                      forbiddenState = FORBIDDEN_BRACKET;
                      break;
                    case FORBIDDEN_BRACKET:
                      forbiddenState = FORBIDDEN_BRACKET_BRACKET;
                      break;
                    case FORBIDDEN_BRACKET_BRACKET:
                      break;
                    default:
                      throw new Error("impossible state");
                  }
                  break;
                case GREATER:
                  if (forbiddenState === FORBIDDEN_BRACKET_BRACKET) {
                    this.fail('the string "]]>" is disallowed in char data.');
                  }
                  forbiddenState = FORBIDDEN_START;
                  break;
                case NL_LIKE:
                  if (handler !== void 0) {
                    this.text += `${chunk.slice(start, this.prevI)}
`;
                  }
                  start = this.i;
                  forbiddenState = FORBIDDEN_START;
                  break;
                case EOC:
                  if (handler !== void 0) {
                    this.text += chunk.slice(start);
                  }
                  break scanLoop;
                default:
                  forbiddenState = FORBIDDEN_START;
              }
            }
          this.forbiddenState = forbiddenState;
        }
        handleTextOutsideRoot() {
          let { i: start } = this;
          const { chunk, textHandler: handler } = this;
          let nonSpace = false;
          outRootLoop:
            while (true) {
              const code = this.getCode();
              switch (code) {
                case LESS: {
                  this.state = S_OPEN_WAKA;
                  if (handler !== void 0) {
                    const { text } = this;
                    const slice = chunk.slice(start, this.prevI);
                    if (text.length !== 0) {
                      handler(text + slice);
                      this.text = "";
                    } else if (slice.length !== 0) {
                      handler(slice);
                    }
                  }
                  break outRootLoop;
                }
                case AMP:
                  this.state = S_ENTITY;
                  this.entityReturnState = S_TEXT;
                  if (handler !== void 0) {
                    this.text += chunk.slice(start, this.prevI);
                  }
                  nonSpace = true;
                  break outRootLoop;
                case NL_LIKE:
                  if (handler !== void 0) {
                    this.text += `${chunk.slice(start, this.prevI)}
`;
                  }
                  start = this.i;
                  break;
                case EOC:
                  if (handler !== void 0) {
                    this.text += chunk.slice(start);
                  }
                  break outRootLoop;
                default:
                  if (!isS(code)) {
                    nonSpace = true;
                  }
              }
            }
          if (!nonSpace) {
            return;
          }
          if (!this.sawRoot && !this.reportedTextBeforeRoot) {
            this.fail("text data outside of root node.");
            this.reportedTextBeforeRoot = true;
          }
          if (this.closedRoot && !this.reportedTextAfterRoot) {
            this.fail("text data outside of root node.");
            this.reportedTextAfterRoot = true;
          }
        }
        pushAttribNS(name, value) {
          var _a;
          const { prefix, local } = this.qname(name);
          const attr = { name, prefix, local, value };
          this.attribList.push(attr);
          (_a = this.attributeHandler) === null || _a === void 0 ? void 0 : _a.call(this, attr);
          if (prefix === "xmlns") {
            const trimmed = value.trim();
            if (this.currentXMLVersion === "1.0" && trimmed === "") {
              this.fail("invalid attempt to undefine prefix in XML 1.0");
            }
            this.topNS[local] = trimmed;
            nsPairCheck(this, local, trimmed);
          } else if (name === "xmlns") {
            const trimmed = value.trim();
            this.topNS[""] = trimmed;
            nsPairCheck(this, "", trimmed);
          }
        }
        pushAttribPlain(name, value) {
          var _a;
          const attr = { name, value };
          this.attribList.push(attr);
          (_a = this.attributeHandler) === null || _a === void 0 ? void 0 : _a.call(this, attr);
        }
        /**
         * End parsing. This performs final well-formedness checks and resets the
         * parser to a clean state.
         *
         * @returns this
         */
        end() {
          var _a, _b;
          if (!this.sawRoot) {
            this.fail("document must contain a root element.");
          }
          const { tags } = this;
          while (tags.length > 0) {
            const tag = tags.pop();
            this.fail(`unclosed tag: ${tag.name}`);
          }
          if (this.state !== S_BEGIN && this.state !== S_TEXT) {
            this.fail("unexpected end.");
          }
          const { text } = this;
          if (text.length !== 0) {
            (_a = this.textHandler) === null || _a === void 0 ? void 0 : _a.call(this, text);
            this.text = "";
          }
          this._closed = true;
          (_b = this.endHandler) === null || _b === void 0 ? void 0 : _b.call(this);
          this._init();
          return this;
        }
        /**
         * Resolve a namespace prefix.
         *
         * @param prefix The prefix to resolve.
         *
         * @returns The namespace URI or ``undefined`` if the prefix is not defined.
         */
        resolve(prefix) {
          var _a, _b;
          let uri = this.topNS[prefix];
          if (uri !== void 0) {
            return uri;
          }
          const { tags } = this;
          for (let index = tags.length - 1; index >= 0; index--) {
            uri = tags[index].ns[prefix];
            if (uri !== void 0) {
              return uri;
            }
          }
          uri = this.ns[prefix];
          if (uri !== void 0) {
            return uri;
          }
          return (_b = (_a = this.opt).resolvePrefix) === null || _b === void 0 ? void 0 : _b.call(_a, prefix);
        }
        /**
         * Parse a qname into its prefix and local name parts.
         *
         * @param name The name to parse
         *
         * @returns
         */
        qname(name) {
          const colon = name.indexOf(":");
          if (colon === -1) {
            return { prefix: "", local: name };
          }
          const local = name.slice(colon + 1);
          const prefix = name.slice(0, colon);
          if (prefix === "" || local === "" || local.includes(":")) {
            this.fail(`malformed name: ${name}.`);
          }
          return { prefix, local };
        }
        processAttribsNS() {
          var _a;
          const { attribList } = this;
          const tag = this.tag;
          {
            const { prefix, local } = this.qname(tag.name);
            tag.prefix = prefix;
            tag.local = local;
            const uri = tag.uri = (_a = this.resolve(prefix)) !== null && _a !== void 0 ? _a : "";
            if (prefix !== "") {
              if (prefix === "xmlns") {
                this.fail('tags may not have "xmlns" as prefix.');
              }
              if (uri === "") {
                this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
                tag.uri = prefix;
              }
            }
          }
          if (attribList.length === 0) {
            return;
          }
          const { attributes } = tag;
          const seen = /* @__PURE__ */ new Set();
          for (const attr of attribList) {
            const { name, prefix, local } = attr;
            let uri;
            let eqname;
            if (prefix === "") {
              uri = name === "xmlns" ? XMLNS_NAMESPACE : "";
              eqname = name;
            } else {
              uri = this.resolve(prefix);
              if (uri === void 0) {
                this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
                uri = prefix;
              }
              eqname = `{${uri}}${local}`;
            }
            if (seen.has(eqname)) {
              this.fail(`duplicate attribute: ${eqname}.`);
            }
            seen.add(eqname);
            attr.uri = uri;
            attributes[name] = attr;
          }
          this.attribList = [];
        }
        processAttribsPlain() {
          const { attribList } = this;
          const attributes = this.tag.attributes;
          for (const { name, value } of attribList) {
            if (attributes[name] !== void 0) {
              this.fail(`duplicate attribute: ${name}.`);
            }
            attributes[name] = value;
          }
          this.attribList = [];
        }
        /**
         * Handle a complete open tag. This parser code calls this once it has seen
         * the whole tag. This method checks for well-formeness and then emits
         * ``onopentag``.
         */
        openTag() {
          var _a;
          this.processAttribs();
          const { tags } = this;
          const tag = this.tag;
          tag.isSelfClosing = false;
          (_a = this.openTagHandler) === null || _a === void 0 ? void 0 : _a.call(this, tag);
          tags.push(tag);
          this.state = S_TEXT;
          this.name = "";
        }
        /**
         * Handle a complete self-closing tag. This parser code calls this once it has
         * seen the whole tag. This method checks for well-formeness and then emits
         * ``onopentag`` and ``onclosetag``.
         */
        openSelfClosingTag() {
          var _a, _b, _c;
          this.processAttribs();
          const { tags } = this;
          const tag = this.tag;
          tag.isSelfClosing = true;
          (_a = this.openTagHandler) === null || _a === void 0 ? void 0 : _a.call(this, tag);
          (_b = this.closeTagHandler) === null || _b === void 0 ? void 0 : _b.call(this, tag);
          const top = this.tag = (_c = tags[tags.length - 1]) !== null && _c !== void 0 ? _c : null;
          if (top === null) {
            this.closedRoot = true;
          }
          this.state = S_TEXT;
          this.name = "";
        }
        /**
         * Handle a complete close tag. This parser code calls this once it has seen
         * the whole tag. This method checks for well-formeness and then emits
         * ``onclosetag``.
         */
        closeTag() {
          const { tags, name } = this;
          this.state = S_TEXT;
          this.name = "";
          if (name === "") {
            this.fail("weird empty close tag.");
            this.text += "</>";
            return;
          }
          const handler = this.closeTagHandler;
          let l = tags.length;
          while (l-- > 0) {
            const tag = this.tag = tags.pop();
            this.topNS = tag.ns;
            handler === null || handler === void 0 ? void 0 : handler(tag);
            if (tag.name === name) {
              break;
            }
            this.fail("unexpected close tag.");
          }
          if (l === 0) {
            this.closedRoot = true;
          } else if (l < 0) {
            this.fail(`unmatched closing tag: ${name}.`);
            this.text += `</${name}>`;
          }
        }
        /**
         * Resolves an entity. Makes any necessary well-formedness checks.
         *
         * @param entity The entity to resolve.
         *
         * @returns The parsed entity.
         */
        parseEntity(entity) {
          if (entity[0] !== "#") {
            const defined = this.ENTITIES[entity];
            if (defined !== void 0) {
              return defined;
            }
            this.fail(this.isName(entity) ? "undefined entity." : "disallowed character in entity name.");
            return `&${entity};`;
          }
          let num = NaN;
          if (entity[1] === "x" && /^#x[0-9a-f]+$/i.test(entity)) {
            num = parseInt(entity.slice(2), 16);
          } else if (/^#[0-9]+$/.test(entity)) {
            num = parseInt(entity.slice(1), 10);
          }
          if (!this.isChar(num)) {
            this.fail("malformed character entity.");
            return `&${entity};`;
          }
          return String.fromCodePoint(num);
        }
      };
      exports.SaxesParser = SaxesParser;
    }
  });

  // node_modules/uxml-preview/dist/index.js
  var dist_exports = {};
  __export(dist_exports, {
    EDITOR_DEFAULT_FACE_INFO: () => _e,
    KNOWN_DIVERGENCES: () => xr,
    NODE_ATTRIBUTE: () => Pi,
    PART_ATTRIBUTE: () => Bi,
    PART_OWNER_ATTRIBUTE: () => Wi,
    TEMPLATE_DEPTH_LIMIT: () => bt,
    USS_STATES: () => ve,
    classifyVisibility: () => wr,
    collectDependencies: () => hr,
    createDefaultMeasureText: () => oi,
    expandTemplates: () => ii,
    explainProperty: () => yr,
    isInherited: () => wi,
    isLayoutEngineReady: () => gr,
    liveNodeCount: () => br,
    loadLayoutEngine: () => mr,
    parse: () => Ct,
    render: () => kr,
    resolveStyles: () => sr,
    serialize: () => vr,
    supportedControlNames: () => Bt,
    textHeight: () => rn
  });

  // node_modules/yoga-layout/dist/binaries/yoga-wasm-base64-esm.js
  var import_meta = {};
  var loadYoga = (() => {
    var _scriptDir = import_meta.url;
    return (function(loadYoga3) {
      loadYoga3 = loadYoga3 || {};
      var h;
      h || (h = typeof loadYoga3 !== "undefined" ? loadYoga3 : {});
      var aa, ca;
      h.ready = new Promise(function(a, b2) {
        aa = a;
        ca = b2;
      });
      var da = Object.assign({}, h), q = "";
      "undefined" != typeof document && document.currentScript && (q = document.currentScript.src);
      _scriptDir && (q = _scriptDir);
      0 !== q.indexOf("blob:") ? q = q.substr(0, q.replace(/[?#].*/, "").lastIndexOf("/") + 1) : q = "";
      var ea = h.print || console.log.bind(console), v = h.printErr || console.warn.bind(console);
      Object.assign(h, da);
      da = null;
      var w;
      h.wasmBinary && (w = h.wasmBinary);
      var noExitRuntime = h.noExitRuntime || true;
      "object" != typeof WebAssembly && x("no native wasm support detected");
      var fa, ha = false;
      function z(a, b2, c) {
        c = b2 + c;
        for (var d = ""; !(b2 >= c); ) {
          var e = a[b2++];
          if (!e) break;
          if (e & 128) {
            var f = a[b2++] & 63;
            if (192 == (e & 224)) d += String.fromCharCode((e & 31) << 6 | f);
            else {
              var g = a[b2++] & 63;
              e = 224 == (e & 240) ? (e & 15) << 12 | f << 6 | g : (e & 7) << 18 | f << 12 | g << 6 | a[b2++] & 63;
              65536 > e ? d += String.fromCharCode(e) : (e -= 65536, d += String.fromCharCode(55296 | e >> 10, 56320 | e & 1023));
            }
          } else d += String.fromCharCode(e);
        }
        return d;
      }
      var ia, ja, A, C2, ka, D2, E2, la, ma;
      function na() {
        var a = fa.buffer;
        ia = a;
        h.HEAP8 = ja = new Int8Array(a);
        h.HEAP16 = C2 = new Int16Array(a);
        h.HEAP32 = D2 = new Int32Array(a);
        h.HEAPU8 = A = new Uint8Array(a);
        h.HEAPU16 = ka = new Uint16Array(a);
        h.HEAPU32 = E2 = new Uint32Array(a);
        h.HEAPF32 = la = new Float32Array(a);
        h.HEAPF64 = ma = new Float64Array(a);
      }
      var oa, pa = [], qa = [], ra = [];
      function sa() {
        var a = h.preRun.shift();
        pa.unshift(a);
      }
      var F2 = 0, ta = null, G = null;
      function x(a) {
        if (h.onAbort) h.onAbort(a);
        a = "Aborted(" + a + ")";
        v(a);
        ha = true;
        a = new WebAssembly.RuntimeError(a + ". Build with -sASSERTIONS for more info.");
        ca(a);
        throw a;
      }
      function ua(a) {
        return a.startsWith("data:application/octet-stream;base64,");
      }
      var H;
      H = "data:application/octet-stream;base64,AGFzbQEAAAABugM3YAF/AGACf38AYAF/AX9gA39/fwBgAn98AGACf38Bf2ADf39/AX9gBH9/f30BfWADf398AGAAAGAEf39/fwBgAX8BfGACf38BfGAFf39/f38Bf2AAAX9gA39/fwF9YAZ/f31/fX8AYAV/f39/fwBgAn9/AX1gBX9/f319AX1gAX8BfWADf35/AX5gB39/f39/f38AYAZ/f39/f38AYAR/f39/AX9gBn9/f319fQF9YAR/f31/AGADf399AX1gBn98f39/fwF/YAR/fHx/AGACf30AYAh/f39/f39/fwBgDX9/f39/f39/f39/f38AYAp/f39/f39/f39/AGAFf39/f38BfGAEfHx/fwF9YA1/fX1/f399fX9/f39/AX9gB39/f319f38AYAJ+fwF/YAN/fX0BfWABfAF8YAN/fHwAYAR/f319AGAHf39/fX19fQF9YA1/fX99f31/fX19fX1/AX9gC39/f39/f399fX19AX9gCH9/f39/f319AGAEf39+fgBgB39/f39/f38Bf2ACfH8BfGAFf398fH8AYAN/f38BfGAEf39/fABgA39/fQBgBn9/fX99fwF/ArUBHgFhAWEAHwFhAWIAAwFhAWMACQFhAWQAFgFhAWUAEQFhAWYAIAFhAWcAAAFhAWgAIQFhAWkAAwFhAWoAAAFhAWsAFwFhAWwACgFhAW0ABQFhAW4AAwFhAW8AAQFhAXAAFwFhAXEABgFhAXIAAAFhAXMAIgFhAXQACgFhAXUADQFhAXYAFgFhAXcAAgFhAXgAAwFhAXkAGAFhAXoAAgFhAUEAAQFhAUIAEQFhAUMAAQFhAUQAAAOiAqACAgMSBwcACRkDAAoRBgYKEwAPDxMBBiMTCgcHGgMUASQFJRQHAwMKCgMmAQYYDxobFAAKBw8KBwMDAgkCAAAFGwACBwIHBgIDAQMIDAABKAkHBQURACkZASoAAAIrLAIALQcHBy4HLwkFCgMCMA0xAgMJAgACAQYKAQIBBQEACQIFAQEABQAODQ0GFQIBHBUGAgkCEAAAAAUyDzMMBQYINAUCAwUODg41AgMCAgIDBgICNgIBDAwMAQsLCwsLCx0CAAIAAAABABABBQICAQMCEgMMCwEBAQEBAQsLAQICAwICAgICAgIDAgIICAEICAgEBAQEBAQEBAQABAQABAQEBAAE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GiABQQA2AvADIAFCADcC6AMgAigC7AMiAyACKALoAyIERwRAIAMgBGsiBEEASA0FIAEgBBAeIgM2AuwDIAEgAzYC6AMgASADIARqNgLwAyACKALoAyIEIAIoAuwDIghHBEADQCADIAQoAgA2AgAgA0EEaiEDIARBBGoiBCAIRw0ACwsgASADNgLsAwsgASACKQL0AzcC9AMgASACKAKEBDYChAQgASACKQL8AzcC/AMgAUEANgLkAwsgBSABNgIAIAEgADYC5AMLIAZBAWohBiAFQQRqIgUgB0cNAAsLDwsQAgALUAACQAJAAkACQAJAIAIOBAQAAQIDCyAAIAEgAUEwahBDDwsgACABIAFBMGogAxBEDwsgACABIAFBMGoQQg8LECQACyAAIAEgAUEwaiADEEULcAIBfwF9IwBBEGsiBCQAIARBCGogACABQQJ0QdwlaigCACACEDZDAADAfyEFAkACQAJAIAQtAAxBAWsOAgABAgsgBCoCCCEFDAELIAQqAgggA5RDCtcjPJQhBQsgBEEQaiQAIAVDAAAAACAFIAVbGwt5AgF/AX0jAEEQayIDJAAgA0EIaiAAIAFBAnRB7CVqKAIAIAIQU0MAAMB/IQQCQAJAAkAgAy0ADEEBaw4CAAECCyADKgIIIQQMAQsgAyoCCEMAAAAAlEMK1yM8lCEECyADQRBqJAAgBEMAAAAAl0MAAAAAIAQgBFsbC1QAAkACQAJAAkACQCACDgQEAAECAwsgACABIAFBwgBqEEMPCyAAIAEgAUHCAGogAxBEDwsgACABIAFBwgBqEEIPCxAkAAsgACABIAFBwgBqIAMQRQsvACAAIAJFQQF0IgIgASADEGAgACACIAEQS5IgACACIAEgAxB/IAAgAiABEFKSkgvOAQIDfwJ9IwBBEGsiAyQAQQEhBCADQQhqIABB/ABqIgUgACABQQF0akH2AGoiAS8BABAfAkACQCADKgIIIgcgAioCACIGXARAIAcgB1sEQCACLQAEIQIMAgsgBiAGXCEECyACLQAEIQIgBEUNACADLQAMIAJB/wFxRg0BCyAFIAEgBiACEDkDQCAALQAAIgFBBHENASAAIAFBBHI6AAAgACgCECIBBEAgACABEQAACyAAQYCAgP4HNgKcASAAKALkAyIADQALCyADQRBqJAALzgECA38CfSMAQRBrIgMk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AWsOAgABAgsgBCoCCCEFDAELIAQqAgggA5RDCtcjPJQhBQsgBEEQaiQAIAVDAAAAACAFIAVbGwscACAAIAFBCCACpyACQiCIpyADpyADQiCIpxAVCwUAEFgACzkAIABFBEBBAA8LAn8gAUGAf3FBgL8DRiABQf8ATXJFBEBB/DtBGTYCAEF/DAELIAAgAToAAEEBCwvEAgACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQCABQQlrDhIACgsMCgsCAwQFDAsMDAoLBwgJCyACIAIoAgAiAUEEajYCACAAIAEoAgA2AgAPCwALIAIgAigCACIBQQRqNgIAIAAgATIBADcDAA8LIAIgAigCACIBQQRqNgIAIAAgATMBADcDAA8LIAIgAigCACIBQQRqNgIAIAAgATAAADcDAA8LIAIgAigCACIBQQRqNgIAIAAgATEAADcDAA8LAAsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKwMAOQMADwsgACACIAMRAQALDwsgAiACKAIAIgFBBGo2AgAgACABNAIANwMADwsgAiACKAIAIgFBBGo2AgAgACABNQIANwMADwsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKQMANwMAC84BAgN/An0jAEEQayIDJABBASEEIANBCGogAEH8AGoiBSAAIAFBAXRqQegAaiIBLwEAEB8CQAJAIAMqAggiByACKgIAIgZcBEAgByAHWwRAIAItAAQhAgwCCyAGIAZcIQQLIAItAAQhAiAERQ0AIAMtAAwgAkH/AXFGDQELIAUgASAGIAIQOQNAIAAtAAAiAUEEcQ0BIAAgAUEEcjoAACAAKAIQIgEEQCAAIAERAAALIABBgICA/gc2ApwBIAAoAuQDIgANAAsLIANBEGokAAtdAQR/IAAoAgAhAgNAIAIsAAAiAxBXBEBBfyEEIAAgAkEBaiICNgIAIAFBzJmz5gBNBH9BfyADQTBrIgMgAUEKbCIEaiADIARB/////wdzShsFIAQLIQEMAQsLIAELrhQCEn8BfiMAQdAAayIIJAAgCCABNgJMIAhBN2ohFyAIQThqIRQCQAJAAkACQANAIAEhDSAHIA5B/////wdzSg0BIAcgDmohDgJAAkACQCANIgctAAAiCQRAA0ACQAJAIAlB/wFxIgFFBEAgByEBDAELIAFBJUcNASAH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IQEgAEIANwIEIAAgATYCACABIAA2AgQgAkEQaiQAIAALGwEBfyAABEAgACgCACIBBEAgARAjCyAAECMLC0kBAn9BBBAeIQFBIBAeIgBBADYCHCAAQoCAgICAgIDAPzcCFCAAQgA3AgwgAEEAOgAIIABBAzYCBCAAQQA2AgAgASAANgIAIAELIAAgAkEFR0EAIAIbRQRAQbgwIAMgBBBJDwsgAyAEEHALIgEBfiABIAKtIAOtQiCGhCAEIAARFQAiBUIgiKckASAFpwuoAQEFfyAAKAJUIgMoAgAhBSADKAIEIgQgACgCFCAAKAIcIgdrIgYgBCAGSRsiBgRAIAUgByAGECsaIAMgAygCACAGaiIFNgIAIAMgAygCBCAGayIENgIECyAEIAIgAiAESxsiBARAIAUgASAEECsaIAMgAygCACAEaiIFNgIAIAMgAygCBCAEazYCBAsgBUEAOgAAIAAgACgCLCIBNgIcIAAgATYCFCACCwQAQgALBABBAAuKBQIGfgJ/IAEgASgCAEEHakF4cSIBQRBqNgIAIAAhCSABKQMAIQMgASkDCCEGIwBBIGsiCCQAAkAgBkL///////////8AgyIEQoCAgICAgMCAPH0gBEKAgICAgIDA/8MAfVQEQCAGQgSGIANCPIiEIQQgA0L//////////w+DIgNCgYCAgICAgIAIWgRAIARCgYCAgICAgIDAAHwhAgwCCyAEQoCAgICAgICAQH0hAiADQoCAgICAgICACFINASACIARCAYN8IQIMAQsgA1AgBEKAgICAgIDA//8AVCAEQoCAgICAgMD//wBRG0UEQCAGQgSGIANCPIiEQv////////8Dg0KAgICAgICA/P8AhCECDAELQoCAgICAgID4/wAhAiAEQv///////7//wwBWDQBCACECIARCMIinIgBBkfcASQ0AIAMhAiAGQv///////z+DQoCAgICAgMAAhCIFIQcCQCAAQYH3AGsiAUHAAHEEQCACIAFBQGqthiEHQgAhAgwBCyABRQ0AIAcgAa0iBIYgAkHAACABa62IhCEHIAIgBIYhAgsgCCACNwMQIAggBzcDGAJAQYH4ACAAayIAQcAAcQRAIAUgAEFAaq2IIQNCACEFDAELIABFDQAgBUHAACAAa62GIAMgAK0iAoiEIQMgBSACiCEFCyAIIAM3AwAgCCAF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ASAAKAIAIQAgASACQQFxBH8gASgCACAAaigCAAUgAAsRCwALYQECfyMAQRBrIgIkACABIAAoAgQiA0EBdWohASAAKAIAIQAgAiABIANBAXEEfyABKAIAIABqKAIABSAACxEBAEEQEB4iACACKQMINwMIIAAgAikDADcDACACQRBqJAAgAAtjAQJ/IwBBEGsiAyQAIAEgACgCBCIEQQF1aiEBIAAoAgAhACADIAEgAiAEQQFxBH8gASgCACAAaigCAAUgAAsRAwBBEBAeIgAgAykDCDcDCCAAIAMpAwA3AwAgA0EQaiQAIAALNwEBfyABIAAoAgQiA0EBdWohASAAKAIAIQAgASACIANBAXEEfyABKAIAIABqKAIABSAACxEEAAs5AQF/IAEgACgCBCIEQQF1aiEBIAAoAgAhACABIAIgAyAEQQFxBH8gASgCACAAaigCAAUgAAsRCAALCQAgASAAEQIACwUAQcM7Cw8AIAEgACgCAGogAjYCAAsNACABIAAoAgBqKAIACxgBAX9BEBAeIgBCADcDCCAAQQA2AgAgAAsYAQF/QRAQHiIAQgA3AwAgAEIANwMIIAALDABBMBAeQQBBMBAqCzcBAX8gASAAKAIEIgNBAXVqIQEgACgCACEAIAEgAiADQQFxBH8gASgCACAAaigCAAUgAAsRHgALBQBBvjsLIQAgACABKAIAIAEgASwAC0EASBtBuzsgAigCABAQNgIACyoBAX9BDBAeIgFBADoABCABIAAoAgA2AgggAEEANgIAIAFB2Cc2AgAgAQsFAEG7OwsFAEG4OwshACAAIAEoAgAgASABLAALQQBIG0GkOyACKAIAEBA2AgAL2AEBBH8jAEEgayIDJAAgASgCACIEQfD///8HSQRAAkACQCAEQQtPBEAgBEEPckEBaiIFEB4hBiADIAVBgICAgHhyNgIQIAMgBjYCCCADIAQ2AgwgBCAGaiEFDAELIAMgBDoAEyADQQhqIgYgBGohBSAERQ0BCyAGIAFBBGogBBArGgsgBUEAOgAAIAMgAjYCACADQRhqIANBCGogAyAAEQMAIAMoAhgQHSADKAIYIgAQBiADKAIAEAYgAywAE0EASARAIAMoAggQIwsgA0EgaiQAIAAPCxACAAsqAQF/QQwQHiIBQQA6AAQgASAAKAIANgIIIABBADYCACABQeAmNgIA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AkEIaiAIIAYQHyACIAcgAC8AABAfQQEhAyACKgIIIgogAioCACILXAR/IAogClsNAyALIAtcBSADC0UNAiACLQAMIAItAARHDQILIABBAmohAEEBIQMgBCEGQQEhBCAGRQ0ACyABLwB6IgBBB3FFBEAgBS0AekEHcUUNAgsgCCAAECAiCiAHIAUvAHoQICILWw0BIAogClsNACALIAtcDQELIAFBFGogBUEUakHoABArGiABQfwAaiAFQfwAahCgAQNAIAEtAAAiAEEEcQ0BIAEgAEEEcjoAACABKAIQIgAEQCABIAARAAALIAFBgICA/gc2ApwBIAEoAuQDIgENAAsLIAJBEGokAAvGAwEEfyMAQaAEayICJAAgACgCBCEBIABBADYCBCABBEAgASABKAIAKAIEEQAACyAAKAIIIQEgAEEANgIIIAEEQCABIAEoAgAoAgQRAAALAkAgACgCACIAKALoAyAAKALsA0YEQCAAKALkAw0BIAAgAkEYaiAAKAL0AxBcIgEpAgA3AgAgACABKAIQNgIQIAAgASkCCDcCCCAAQRRqIAFBFGpB6AAQKxogACABKQKMATcCjAEgACABKQKEATcChAEgACABKQJ8NwJ8IAEoApQBIQQgAUEANgKUASAAKAKUASEDIAAgBDYClAEgAwRAIAMQWwsgAEGYAWogAUGYAWpB0AIQKxogACgC6AMiAwRAIAAgAzYC7AMgAxAjCyAAIAEoAugDNgLoAyAAIAEoAuwDNgLsAyAAIAEoAvADNgLwAyABQQA2AvADIAFCADcC6AMgACABKQL8AzcC/AMgACABKQL0AzcC9AMgACABKAKEBDYChAQgASgClAEhACABQQA2ApQBIAAEQCAAEFsLIAJBoARqJAAPCyACQfAcNgIQIABBBUHYJSACQRBqECwQJAALIAJB5hE2AgAgAEEFQdglIAIQLBAkAAsLAEEMEB4gABCiAQsLAEEMEB5BABCiAQsNACAAKAIALQAIQQFxCwoAIAAoAgAoAhQLGQAgAUH/AXEEQBACAAsgACgCACgCEEEBcQsYACAAKAIAIgAgAC0ACEH+AXEgAXI6AAgLJgAgASAAKAIAIgAoAhRHBEAgACABNgIUIAAgACgCDEEBajYCDAsLkgEBAn8jAEEQayICJAAgACgCACEAIAFDAAAAAGAEQCABIAAqAhhcBEAgACABOAIYIAAgACgCDEEBajYCDAsgAkEQaiQADwsgAkGIFDYCACMAQRBrIgMkACADIAI2AgwCQCAARQRAQbgwQdglIAIQSRoMAQsgAEEAQQVB2CUgAiAAKAIEEQ0AGgsgA0EQaiQAECQACz8AIAFB/wFxRQRAIAIgACgCACIAKAIQIgFBAXFHBEAgACABQX5xIAJyNgIQIAAgACgCDEEBajYCDAsPCxACAAsL4CYjAEGACAuBHk9ubHkgbGVhZiBub2RlcyB3aXRoIGN1c3RvbSBtZWFzdXJlIGZ1bmN0aW9ucyBzaG91bGQgbWFudWFsbHkgbWFyayB0aGVtc2VsdmVzIGFzIGRpcnR5AGlzRGlydHkAbWFya0RpcnR5AGRlc3Ryb3kAc2V0RGlzcGxheQBnZXREaXNwbGF5AHNldEZsZXgALSsgICAwWDB4AC0wWCswWCAwWC0weCsweCAweABzZXRGbGV4R3JvdwBnZXRGbGV4R3JvdwBzZXRPdmVyZmxvdwBnZXRPdmVyZmxvdwBoYXNOZXdMYXlvdXQAY2FsY3VsYXRlTGF5b3V0AGdldENvbXB1dGVkTGF5b3V0AHVuc2lnbmVkIHNob3J0AGdldENoaWxkQ291bnQAdW5zaWduZWQgaW50AHNldEp1c3RpZnlDb250ZW50AGdldEp1c3RpZnlDb250ZW50AGF2YWlsYWJsZUhlaWdodCBpcyBpbmRlZmluaXRlIHNvIGhlaWdodFNpemluZ01vZGUgbXVzdCBiZSBTaXppbmdNb2RlOjpNYXhDb250ZW50AGF2YWlsYWJsZVdpZHRoIGlzIGluZGVmaW5pdGUgc28gd2lkdGhTaXppbmdNb2RlIG11c3QgYmUgU2l6aW5nTW9kZTo6TWF4Q29udGVudABzZXRBbGlnbkNvbnRlbnQAZ2V0QWxpZ25Db250ZW50AGdldFBhcmVudABpbXBsZW1lbnQAc2V0TWF4SGVpZ2h0UGVyY2VudABzZXRIZWlnaHRQZXJjZW50AHNldE1pbkhlaWdodFBlcmNlbnQAc2V0RmxleEJhc2lzUGVyY2VudABzZXRHYXBQZXJjZW50AHNldFBvc2l0aW9uUGVyY2VudABzZXRNYXJnaW5QZXJjZW50AHNldE1heFdpZHRoUGVyY2VudABzZXRXaWR0aFBlcmNlbnQAc2V0TWluV2lkdGhQZXJjZW50AHNldFBhZGRpbmdQZXJjZW50AGhhbmRsZS50eXBlKCkgPT0gU3R5bGVWYWx1ZUhhbmRsZTo6VHlwZTo6UG9pbnQgfHwgaGFuZGxlLnR5cGUoKSA9PSBTdHlsZVZhbHVlSGFuZGxlOjpUeXBlOjpQZXJjZW50AGNyZWF0ZURlZmF1bHQAdW5pdAByaWdodABoZWlnaHQAc2V0TWF4SGVpZ2h0AGdldE1heEhlaWdodABzZXRIZWlnaHQAZ2V0SGVpZ2h0AHNldE1pbkhlaWdodABnZXRNaW5IZWlnaHQAZ2V0Q29tcHV0ZWRIZWlnaHQAZ2V0Q29tcHV0ZWRSaWdodABsZWZ0AGdldENvbXB1dGVkTGVmdAByZXNldABfX2Rlc3RydWN0AGZsb2F0AHVpbnQ2NF90AHVzZVdlYkRlZmF1bHRzAHNldFVzZVdlYkRlZmF1bHRzAHNldEFsaWduSXRlbXMAZ2V0QWxpZ25JdGVtcwBzZXRGbGV4QmFzaXMAZ2V0RmxleEJhc2lzAENhbm5vdCBnZXQgbGF5b3V0IHByb3BlcnRpZXMgb2YgbXVsdGktZWRnZSBzaG9ydGhhbmRzAHNldFBvaW50U2NhbGVGYWN0b3IATWVhc3VyZUNhbGxiYWNrV3JhcHBlcgBEaXJ0aWVkQ2FsbGJhY2tXcmFwcGVyAENhbm5vdCByZXNldCBhIG5vZGUgc3RpbGwgYXR0YWNoZWQgdG8gYSBvd25lcgBzZXRCb3JkZXIAZ2V0Qm9yZGVyAGdldENvbXB1dGVkQm9yZGVyAGdldE51bWJlcgBoYW5kbGUudHlwZSgpID09IFN0eWxlVmFsdWVIYW5kbGU6OlR5cGU6Ok51bWJlcgB1bnNpZ25lZCBjaGFyAHRvcABnZXRDb21wdXRlZFRvcABzZXRGbGV4V3JhcABnZXRGbGV4V3JhcABzZXRHYXAAZ2V0R2FwACVwAHNldEhlaWdodEF1dG8Ac2V0RmxleEJhc2lzQXV0bwBzZXRQb3NpdGlvbkF1dG8Ac2V0TWFyZ2luQXV0bwBzZXRXaWR0aEF1dG8AU2NhbGUgZmFjdG9yIHNob3VsZCBub3QgYmUgbGVzcyB0aGFuIHplcm8Ac2V0QXNwZWN0UmF0aW8AZ2V0QXNwZWN0UmF0aW8Ac2V0UG9zaXRpb24AZ2V0UG9zaXRpb24Abm90aWZ5T25EZXN0cnVjdGlvbgBzZXRGbGV4RGlyZWN0aW9uAGdldEZsZXhEaXJlY3Rpb24Ac2V0RGlyZWN0aW9uAGdldERpcmVjdGlvbgBzZXRNYXJnaW4AZ2V0TWFyZ2luAGdldENvbXB1dGVkTWFyZ2luAG1hcmtMYXlvdXRTZWVuAG5hbgBib3R0b20AZ2V0Q29tcHV0ZWRCb3R0b20AYm9vbABlbXNjcmlwdGVuOjp2YWwAc2V0RmxleFNocmluawBnZXRGbGV4U2hyaW5rAHNldEFsd2F5c0Zvcm1zQ29udGFpbmluZ0Jsb2NrAE1lYXN1cmVDYWxsYmFjawBEaXJ0aWVkQ2FsbGJhY2sAZ2V0TGVuZ3RoAHdpZHRoAHNldE1heFdpZHRoAGdldE1heFdpZHRoAHNldFdpZHRoAGdldFdpZHRoAHNldE1pbldpZHRoAGdldE1pbldpZHRoAGdldENvbXB1dGVkV2lkdGgAcHVzaAAvaG9tZS9ydW5uZXIvd29yay95b2dhL3lvZ2EvamF2YXNjcmlwdC8uLi95b2dhL3N0eWxlL1NtYWxsVmFsdWVCdWZmZXIuaAAvaG9tZS9ydW5uZXIvd29yay95b2dhL3lvZ2EvamF2YXNjcmlwdC8uLi95b2dhL3N0eWxlL1N0eWxlVmFsdWVQb29sLmgAdW5zaWduZWQgbG9uZwBzZXRCb3hTaXppbmcAZ2V0Qm94U2l6aW5nAHN0ZDo6d3N0cmluZwBzdGQ6OnN0cmluZwBzdGQ6OnUxNnN0cmluZwBzdGQ6OnUzMnN0cmluZwBzZXRQYWRkaW5nAGdldFBhZGRpbmcAZ2V0Q29tcHV0ZWRQYWRkaW5nAFRyaWVkIHRvIGNvbnN0cnVjdCBZR05vZGUgd2l0aCBudWxsIGNvbmZpZwBBdHRlbXB0aW5nIHRvIGNvbnN0cnVjdCBOb2RlIHdpdGggbnVsbCBjb25maWcAY3JlYXRlV2l0aENvbmZpZwBpbmYAc2V0QWxpZ25TZWxmAGdldEFsaWduU2VsZgBTaXplAHZhbHVlAFZhbHVlAGNyZWF0ZQBtZWFzdXJlAHNldFBvc2l0aW9uVHlwZQBnZXRQb3NpdGlvblR5cGUAaXNSZWZlcmVuY2VCYXNlbGluZQBzZXRJc1JlZmVyZW5jZUJhc2VsaW5lAGNvcHlTdHlsZQBkb3VibGUATm9kZQBleHRlbmQAaW5zZXJ0Q2hpbGQAZ2V0Q2hpbGQAcmVtb3ZlQ2hpbGQAdm9pZABzZXRFeHBlcmltZW50YWxGZWF0dXJlRW5hYmxlZABpc0V4cGVyaW1lbnRhbEZlYXR1cmVFbmFibGVkAGRpcnRpZWQAQ2Fubm90IHJlc2V0IGEgbm9kZSB3aGljaCBzdGlsbCBoYXMgY2hpbGRyZW4gYXR0YWNoZWQAdW5zZXRNZWFzdXJlRnVuYwB1bnNldERpcnRpZWRGdW5jAHNldEVycmF0YQBnZXRFcnJhdGEATWVhc3VyZSBmdW5jdGlvbiByZXR1cm5lZCBhbiBpbnZhbGlkIGRpbWVuc2lvbiB0byBZb2dhOiBbd2lkdGg9JWYsIGhlaWdodD0lZl0ARXhwZWN0IGN1c3RvbSBiYXNlbGluZSBmdW5jdGlvbiB0byBub3QgcmV0dXJuIE5hTgBOQU4ASU5GAGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHNob3J0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBzaG9ydD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBpbnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGZsb2F0PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50OF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQ4X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQxNl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQxNl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50MzJfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8Y2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgY2hhcj4Ac3RkOjpiYXNpY19zdHJpbmc8dW5zaWduZWQgY2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8c2lnbmVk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";
      if (!ua(H)) {
        var va = H;
        H = h.locateFile ? h.locateFile(va, q) : q + va;
      }
      function wa() {
        var a = H;
        try {
          if (a == H && w) return new Uint8Array(w);
          if (ua(a)) try {
            var b2 = xa(a.slice(37)), c = new Uint8Array(b2.length);
            for (a = 0; a < b2.length; ++a) c[a] = b2.charCodeAt(a);
            var d = c;
          } catch (f) {
            throw Error("Converting base64 string to bytes failed.");
          }
          else d = void 0;
          var e = d;
          if (e) return e;
          throw "both async and sync fetching of the wasm failed";
        } catch (f) {
          x(f);
        }
      }
      function ya() {
        return w || "function" != typeof fetch ? Promise.resolve().then(function() {
          return wa();
        }) : fetch(H, { credentials: "same-origin" }).then(function(a) {
          if (!a.ok) throw "failed to load wasm binary file at '" + H + "'";
          return a.arrayBuffer();
        }).catch(function() {
          return wa();
        });
      }
      function za(a) {
        for (; 0 < a.length; ) a.shift()(h);
      }
      function Aa(a) {
        if (void 0 === a) return "_unknown";
        a = a.replace(/[^a-zA-Z0-9_]/g, "$");
        var b2 = a.charCodeAt(0);
        return 48 <= b2 && 57 >= b2 ? "_" + a : a;
      }
      function Ba(a, b2) {
        a = Aa(a);
        return function() {
          return b2.apply(this, arguments);
        };
      }
      var J = [{}, { value: void 0 }, { value: null }, { value: true }, { value: false }], Ca = [];
      function Da(a) {
        var b2 = Error, c = Ba(a, function(d) {
          this.name = a;
          this.message = d;
          d = Error(d).stack;
          void 0 !== d && (this.stack = this.toString() + "\n" + d.replace(/^Error(:[^\n]*)?\n/, ""));
        });
        c.prototype = Object.create(b2.prototype);
        c.prototype.constructor = c;
        c.prototype.toString = function() {
          return void 0 === this.message ? this.name : this.name + ": " + this.message;
        };
        return c;
      }
      var K = void 0;
      function L2(a) {
        throw new K(a);
      }
      var M = (a) => {
        a || L2("Cannot use deleted val. handle = " + a);
        return J[a].value;
      }, Ea = (a) => {
        switch (a) {
          case void 0:
            return 1;
          case null:
            return 2;
          case true:
            return 3;
          case false:
            return 4;
          default:
            var b2 = Ca.length ? Ca.pop() : J.length;
            J[b2] = { ga: 1, value: a };
            return b2;
        }
      }, Fa = void 0, Ga = void 0;
      function N2(a) {
        for (var b2 = ""; A[a]; ) b2 += Ga[A[a++]];
        return b2;
      }
      var O = [];
      function Ha() {
        for (; O.length; ) {
          var a = O.pop();
          a.M.$ = false;
          a["delete"]();
        }
      }
      var P2 = void 0, Q = {};
      function Ia(a, b2) {
        for (void 0 === b2 && L2("ptr should not be undefined"); a.R; ) b2 = a.ba(b2), a = a.R;
        return b2;
      }
      var R2 = {};
      function Ja(a) {
        a = Ka(a);
        var b2 = N2(a);
        S2(a);
        return b2;
      }
      function La(a, b2) {
        var c = R2[a];
        void 0 === c && L2(b2 + " has unknown type " + Ja(a));
        return c;
      }
      function Ma() {
      }
      var Na = false;
      function Oa(a) {
        --a.count.value;
        0 === a.count.value && (a.T ? a.U.W(a.T) : a.P.N.W(a.O));
      }
      function Pa(a, b2, c) {
        if (b2 === c) return a;
        if (void 0 === c.R) return null;
        a = Pa(a, b2, c.R);
        return null === a ? null : c.na(a);
      }
      var Qa = {};
      function Ra(a, b2) {
        b2 = Ia(a, b2);
        return Q[b2];
      }
      var Sa = void 0;
      function Ta(a) {
        throw new Sa(a);
      }
      function Ua(a, b2) {
        b2.P && b2.O || Ta("makeClassHandle requires ptr and ptrType");
        !!b2.U !== !!b2.T && Ta("Both smartPtrType and smartPtr must be specified");
        b2.count = { value: 1 };
        return T2(Object.create(a, { M: { value: b2 } }));
      }
      function T2(a) {
        if ("undefined" === typeof FinalizationRegistry) return T2 = (b2) => b2, a;
        Na = new FinalizationRegistry((b2) => {
          Oa(b2.M);
        });
        T2 = (b2) => {
          var c = b2.M;
          c.T && Na.register(b2, { M: c }, b2);
          return b2;
        };
        Ma = (b2) => {
          Na.unregister(b2);
        };
        return T2(a);
      }
      var Va = {};
      function Wa(a) {
        for (; a.length; ) {
          var b2 = a.pop();
          a.pop()(b2);
        }
      }
      function Xa(a) {
        return this.fromWireType(D2[a >> 2]);
      }
      var U = {}, Ya = {};
      function V(a, b2, c) {
        function d(k2) {
          k2 = c(k2);
          k2.length !== a.length && Ta("Mismatched type converter count");
          for (var m = 0; m < a.length; ++m) W(a[m], k2[m]);
        }
        a.forEach(function(k2) {
          Ya[k2] = b2;
        });
        var e = Array(b2.length), f = [], g = 0;
        b2.forEach((k2, m) => {
          R2.hasOwnProperty(k2) ? e[m] = R2[k2] : (f.push(k2), U.hasOwnProperty(k2) || (U[k2] = []), U[k2].push(() => {
            e[m] = R2[k2];
            ++g;
            g === f.length && d(e);
          }));
        });
        0 === f.length && d(e);
      }
      function Za(a) {
        switch (a) {
          case 1:
            return 0;
          case 2:
            return 1;
          case 4:
            return 2;
          case 8:
            return 3;
          default:
            throw new TypeError("Unknown type size: " + a);
        }
      }
      function W(a, b2, c = {}) {
        if (!("argPackAdvance" in b2)) throw new TypeError("registerType registeredInstance requires argPackAdvance");
        var d = b2.name;
        a || L2('type "' + d + '" must have a positive integer typeid pointer');
        if (R2.hasOwnProperty(a)) {
          if (c.ua) return;
          L2("Cannot register type '" + d + "' twice");
        }
        R2[a] = b2;
        delete Ya[a];
        U.hasOwnProperty(a) && (b2 = U[a], delete U[a], b2.forEach((e) => e()));
      }
      function $a(a) {
        L2(a.M.P.N.name + " instance already deleted");
      }
      function X2() {
      }
      function ab(a, b2, c) {
        if (void 0 === a[b2].S) {
          var d = a[b2];
          a[b2] = function() {
            a[b2].S.hasOwnProperty(arguments.length) || L2("Function '" + c + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + a[b2].S + ")!");
            return a[b2].S[arguments.length].apply(this, arguments);
          };
          a[b2].S = [];
          a[b2].S[d.Z] = d;
        }
      }
      function bb(a, b2) {
        h.hasOwnProperty(a) ? (L2("Cannot register public name '" + a + "' twice"), ab(h, a, a), h.hasOwnProperty(void 0) && L2("Cannot register multiple overloads of a function with the same number of arguments (undefined)!"), h[a].S[void 0] = b2) : h[a] = b2;
      }
      function cb(a, b2, c, d, e, f, g, k2) {
        this.name = a;
        this.constructor = b2;
        this.X = c;
        this.W = d;
        this.R = e;
        this.pa = f;
        this.ba = g;
        this.na = k2;
        this.ja = [];
      }
      function db(a, b2, c) {
        for (; b2 !== c; ) b2.ba || L2("Expected null or instance of " + c.name + ", got an instance of " + b2.name), a = b2.ba(a), b2 = b2.R;
        return a;
      }
      function eb(a, b2) {
        if (null === b2) return this.ea && L2("null is not a valid " + this.name), 0;
        b2.M || L2('Cannot pass "' + fb(b2) + '" as a ' + this.name);
        b2.M.O || L2("Cannot pass deleted object as a pointer of type " + this.name);
        return db(b2.M.O, b2.M.P.N, this.N);
      }
      function gb(a, b2) {
        if (null === b2) {
          this.ea && L2("null is not a valid " + this.name);
          if (this.da) {
            var c = this.fa();
            null !== a && a.push(this.W, c);
            return c;
          }
          return 0;
        }
        b2.M || L2('Cannot pass "' + fb(b2) + '" as a ' + this.name);
        b2.M.O || L2("Cannot pass deleted object as a pointer of type " + this.name);
        !this.ca && b2.M.P.ca && L2("Cannot convert argument of type " + (b2.M.U ? b2.M.U.name : b2.M.P.name) + " to parameter type " + this.name);
        c = db(b2.M.O, b2.M.P.N, this.N);
        if (this.da) switch (void 0 === b2.M.T && L2("Passing raw pointer to smart pointer is illegal"), this.Ba) {
          case 0:
            b2.M.U === this ? c = b2.M.T : L2("Cannot convert argument of type " + (b2.M.U ? b2.M.U.name : b2.M.P.name) + " to parameter type " + this.name);
            break;
          case 1:
            c = b2.M.T;
            break;
          case 2:
            if (b2.M.U === this) c = b2.M.T;
            else {
              var d = b2.clone();
              c = this.xa(c, Ea(function() {
                d["delete"]();
              }));
              null !== a && a.push(this.W, c);
            }
            break;
          default:
            L2("Unsupporting sharing policy");
        }
        return c;
      }
      function hb(a, b2) {
        if (null === b2) return this.ea && L2("null is not a valid " + this.name), 0;
        b2.M || L2('Cannot pass "' + fb(b2) + '" as a ' + this.name);
        b2.M.O || L2("Cannot pass deleted object as a pointer of type " + this.name);
        b2.M.P.ca && L2("Cannot convert argument of type " + b2.M.P.name + " to parameter type " + this.name);
        return db(b2.M.O, b2.M.P.N, this.N);
      }
      function Y2(a, b2, c, d) {
        this.name = a;
        this.N = b2;
        this.ea = c;
        this.ca = d;
        this.da = false;
        this.W = this.xa = this.fa = this.ka = this.Ba = this.wa = void 0;
        void 0 !== b2.R ? this.toWireType = gb : (this.toWireType = d ? eb : hb, this.V = null);
      }
      function ib(a, b2) {
        h.hasOwnProperty(a) || Ta("Replacing nonexistant public symbol");
        h[a] = b2;
        h[a].Z = void 0;
      }
      function jb(a, b2) {
        var c = [];
        return function() {
          c.length = 0;
          Object.assign(c, arguments);
          if (a.includes("j")) {
            var d = h["dynCall_" + a];
            d = c && c.length ? d.apply(null, [b2].concat(c)) : d.call(null, b2);
          } else d = oa.get(b2).apply(null, c);
          return d;
        };
      }
      function Z(a, b2) {
        a = N2(a);
        var c = a.includes("j") ? jb(a, b2) : oa.get(b2);
        "function" != typeof c && L2("unknown function pointer with signature " + a + ": " + b2);
        return c;
      }
      var mb = void 0;
      function nb(a, b2) {
        function c(f) {
          e[f] || R2[f] || (Ya[f] ? Ya[f].forEach(c) : (d.push(f), e[f] = true));
        }
        var d = [], e = {};
        b2.forEach(c);
        throw new mb(a + ": " + d.map(Ja).join([", "]));
      }
      function ob(a, b2, c, d, e) {
        var f = b2.length;
        2 > f && L2("argTypes array size mismatch! Must at least get return value and 'this' types!");
        var g = null !== b2[1] && null !== c, k2 = false;
        for (c = 1; c < b2.length; ++c) if (null !== b2[c] && void 0 === b2[c].V) {
          k2 = true;
          break;
        }
        var m = "void" !== b2[0].name, l = f - 2, n = Array(l), p = [], r = [];
        return function() {
          arguments.length !== l && L2("function " + a + " called with " + arguments.length + " arguments, expected " + l + " args!");
          r.length = 0;
          p.length = g ? 2 : 1;
          p[0] = e;
          if (g) {
            var u = b2[1].toWireType(r, this);
            p[1] = u;
          }
          for (var t = 0; t < l; ++t) n[t] = b2[t + 2].toWireType(r, arguments[t]), p.push(n[t]);
          t = d.apply(null, p);
          if (k2) Wa(r);
          else for (var y2 = g ? 1 : 2; y2 < b2.length; y2++) {
            var B = 1 === y2 ? u : n[y2 - 2];
            null !== b2[y2].V && b2[y2].V(B);
          }
          u = m ? b2[0].fromWireType(t) : void 0;
          return u;
        };
      }
      function pb(a, b2) {
        for (var c = [], d = 0; d < a; d++) c.push(E2[b2 + 4 * d >> 2]);
        return c;
      }
      function qb(a) {
        4 < a && 0 === --J[a].ga && (J[a] = void 0, Ca.push(a));
      }
      function fb(a) {
        if (null === a) return "null";
        var b2 = typeof a;
        return "object" === b2 || "array" === b2 || "function" === b2 ? a.toString() : "" + a;
      }
      function rb(a, b2) {
        switch (b2) {
          case 2:
            return function(c) {
              return this.fromWireType(la[c >> 2]);
            };
          case 3:
            return function(c) {
              return this.fromWireType(ma[c >> 3]);
            };
          default:
            throw new TypeError("Unknown float type: " + a);
        }
      }
      function sb(a, b2, c) {
        switch (b2) {
          case 0:
            return c ? function(d) {
              return ja[d];
            } : function(d) {
              return A[d];
            };
          case 1:
            return c ? function(d) {
              return C2[d >> 1];
            } : function(d) {
              return ka[d >> 1];
            };
          case 2:
            return c ? function(d) {
              return D2[d >> 2];
            } : function(d) {
              return E2[d >> 2];
            };
          default:
            throw new TypeError("Unknown integer type: " + a);
        }
      }
      function tb(a, b2) {
        for (var c = "", d = 0; !(d >= b2 / 2); ++d) {
          var e = C2[a + 2 * d >> 1];
          if (0 == e) break;
          c += String.fromCharCode(e);
        }
        return c;
      }
      function ub(a, b2, c) {
        void 0 === c && (c = 2147483647);
        if (2 > c) return 0;
        c -= 2;
        var d = b2;
        c = c < 2 * a.length ? c / 2 : a.length;
        for (var e = 0; e < c; ++e) C2[b2 >> 1] = a.charCodeAt(e), b2 += 2;
        C2[b2 >> 1] = 0;
        return b2 - d;
      }
      function vb(a) {
        return 2 * a.length;
      }
      function wb(a, b2) {
        for (var c = 0, d = ""; !(c >= b2 / 4); ) {
          var e = D2[a + 4 * c >> 2];
          if (0 == e) break;
          ++c;
          65536 <= e ? (e -= 65536, d += String.fromCharCode(55296 | e >> 10, 56320 | e & 1023)) : d += String.fromCharCode(e);
        }
        return d;
      }
      function xb(a, b2, c) {
        void 0 === c && (c = 2147483647);
        if (4 > c) return 0;
        var d = b2;
        c = d + c - 4;
        for (var e = 0; e < a.length; ++e) {
          var f = a.charCodeAt(e);
          if (55296 <= f && 57343 >= f) {
            var g = a.charCodeAt(++e);
            f = 65536 + ((f & 1023) << 10) | g & 1023;
          }
          D2[b2 >> 2] = f;
          b2 += 4;
          if (b2 + 4 > c) break;
        }
        D2[b2 >> 2] = 0;
        return b2 - d;
      }
      function yb(a) {
        for (var b2 = 0, c = 0; c < a.length; ++c) {
          var d = a.charCodeAt(c);
          55296 <= d && 57343 >= d && ++c;
          b2 += 4;
        }
        return b2;
      }
      var zb = {};
      function Ab(a) {
        var b2 = zb[a];
        return void 0 === b2 ? N2(a) : b2;
      }
      var Bb = [];
      function Cb(a) {
        var b2 = Bb.length;
        Bb.push(a);
        return b2;
      }
      function Db(a, b2) {
        for (var c = Array(a), d = 0; d < a; ++d) c[d] = La(E2[b2 + 4 * d >> 2], "parameter " + d);
        return c;
      }
      var Eb = [], Fb = [null, [], []];
      K = h.BindingError = Da("BindingError");
      h.count_emval_handles = function() {
        for (var a = 0, b2 = 5; b2 < J.length; ++b2) void 0 !== J[b2] && ++a;
        return a;
      };
      h.get_first_emval = function() {
        for (var a = 5; a < J.length; ++a) if (void 0 !== J[a]) return J[a];
        return null;
      };
      Fa = h.PureVirtualError = Da("PureVirtualError");
      for (var Gb = Array(256), Hb = 0; 256 > Hb; ++Hb) Gb[Hb] = String.fromCharCode(Hb);
      Ga = Gb;
      h.getInheritedInstanceCount = function() {
        return Object.keys(Q).length;
      };
      h.getLiveInheritedInstances = function() {
        var a = [], b2;
        for (b2 in Q) Q.hasOwnProperty(b2) && a.push(Q[b2]);
        return a;
      };
      h.flushPendingDeletes = Ha;
      h.setDelayFunction = function(a) {
        P2 = a;
        O.length && P2 && P2(Ha);
      };
      Sa = h.InternalError = Da("InternalError");
      X2.prototype.isAliasOf = function(a) {
        if (!(this instanceof X2 && a instanceof X2)) return false;
        var b2 = this.M.P.N, c = this.M.O, d = a.M.P.N;
        for (a = a.M.O; b2.R; ) c = b2.ba(c), b2 = b2.R;
        for (; d.R; ) a = d.ba(a), d = d.R;
        return b2 === d && c === a;
      };
      X2.prototype.clone = function() {
        this.M.O || $a(this);
        if (this.M.aa) return this.M.count.value += 1, this;
        var a = T2, b2 = Object, c = b2.create, d = Object.getPrototypeOf(this), e = this.M;
        a = a(c.call(b2, d, { M: { value: { count: e.count, $: e.$, aa: e.aa, O: e.O, P: e.P, T: e.T, U: e.U } } }));
        a.M.count.value += 1;
        a.M.$ = false;
        return a;
      };
      X2.prototype["delete"] = function() {
        this.M.O || $a(this);
        this.M.$ && !this.M.aa && L2("Object already scheduled for deletion");
        Ma(this);
        Oa(this.M);
        this.M.aa || (this.M.T = void 0, this.M.O = void 0);
      };
      X2.prototype.isDeleted = function() {
        return !this.M.O;
      };
      X2.prototype.deleteLater = function() {
        this.M.O || $a(this);
        this.M.$ && !this.M.aa && L2("Object already scheduled for deletion");
        O.push(this);
        1 === O.length && P2 && P2(Ha);
        this.M.$ = true;
        return this;
      };
      Y2.prototype.qa = function(a) {
        this.ka && (a = this.ka(a));
        return a;
      };
      Y2.prototype.ha = function(a) {
        this.W && this.W(a);
      };
      Y2.prototype.argPackAdvance = 8;
      Y2.prototype.readValueFromPointer = Xa;
      Y2.prototype.deleteObject = function(a) {
        if (null !== a) a["delete"]();
      };
      Y2.prototype.fromWireType = function(a) {
        function b2() {
          return this.da ? Ua(this.N.X, { P: this.wa, O: c, U: this, T: a }) : Ua(this.N.X, { P: this, O: a });
        }
        var c = this.qa(a);
        if (!c) return this.ha(a), null;
        var d = Ra(this.N, c);
        if (void 0 !== d) {
          if (0 === d.M.count.value) return d.M.O = c, d.M.T = a, d.clone();
          d = d.clone();
          this.ha(a);
          return d;
        }
        d = this.N.pa(c);
        d = Qa[d];
        if (!d) return b2.call(this);
        d = this.ca ? d.la : d.pointerType;
        var e = Pa(c, this.N, d.N);
        return null === e ? b2.call(this) : this.da ? Ua(d.N.X, { P: d, O: e, U: this, T: a }) : Ua(d.N.X, { P: d, O: e });
      };
      mb = h.UnboundTypeError = Da("UnboundTypeError");
      var xa = "function" == typeof atob ? atob : function(a) {
        var b2 = "", c = 0;
        a = a.replace(/[^A-Za-z0-9\+\/=]/g, "");
        do {
          var d = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(c++));
          var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(c++));
          var f = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(c++));
          var g = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(a.charAt(c++));
          d = d << 2 | e >> 4;
          e = (e & 15) << 4 | f >> 2;
          var k2 = (f & 3) << 6 | g;
          b2 += String.fromCharCode(d);
          64 !== f && (b2 += String.fromCharCode(e));
          64 !== g && (b2 += String.fromCharCode(k2));
        } while (c < a.length);
        return b2;
      }, Jb = {
        l: function(a, b2, c, d) {
          x("Assertion failed: " + (a ? z(A, a) : "") + ", at: " + [b2 ? b2 ? z(A, b2) : "" : "unknown filename", c, d ? d ? z(A, d) : "" : "unknown function"]);
        },
        q: function(a, b2, c) {
          a = N2(a);
          b2 = La(b2, "wrapper");
          c = M(c);
          var d = [].slice, e = b2.N, f = e.X, g = e.R.X, k2 = e.R.constructor;
          a = Ba(a, function() {
            e.R.ja.forEach(function(l) {
              if (this[l] === g[l]) throw new Fa("Pure virtual function " + l + " must be implemented in JavaScript");
            }.bind(this));
            Object.defineProperty(this, "__parent", { value: f });
            this.__construct.apply(this, d.call(arguments));
          });
          f.__construct = function() {
            this === f && L2("Pass correct 'this' to __construct");
            var l = k2.implement.apply(void 0, [this].concat(d.call(arguments)));
            Ma(l);
            var n = l.M;
            l.notifyOnDestruction();
            n.aa = true;
            Object.defineProperties(this, { M: { value: n } });
            T2(this);
            l = n.O;
            l = Ia(e, l);
            Q.hasOwnProperty(l) ? L2("Tried to register registered instance: " + l) : Q[l] = this;
          };
          f.__destruct = function() {
            this === f && L2("Pass correct 'this' to __destruct");
            Ma(this);
            var l = this.M.O;
            l = Ia(e, l);
            Q.hasOwnProperty(l) ? delete Q[l] : L2("Tried to unregister unregistered instance: " + l);
          };
          a.prototype = Object.create(f);
          for (var m in c) a.prototype[m] = c[m];
          return Ea(a);
        },
        j: function(a) {
          var b2 = Va[a];
          delete Va[a];
          var c = b2.fa, d = b2.W, e = b2.ia, f = e.map((g) => g.ta).concat(e.map((g) => g.za));
          V([a], f, (g) => {
            var k2 = {};
            e.forEach((m, l) => {
              var n = g[l], p = m.ra, r = m.sa, u = g[l + e.length], t = m.ya, y2 = m.Aa;
              k2[m.oa] = { read: (B) => n.fromWireType(p(r, B)), write: (B, ba) => {
                var I2 = [];
                t(
                  y2,
                  B,
                  u.toWireType(I2, ba)
                );
                Wa(I2);
              } };
            });
            return [{ name: b2.name, fromWireType: function(m) {
              var l = {}, n;
              for (n in k2) l[n] = k2[n].read(m);
              d(m);
              return l;
            }, toWireType: function(m, l) {
              for (var n in k2) if (!(n in l)) throw new TypeError('Missing field:  "' + n + '"');
              var p = c();
              for (n in k2) k2[n].write(p, l[n]);
              null !== m && m.push(d, p);
              return p;
            }, argPackAdvance: 8, readValueFromPointer: Xa, V: d }];
          });
        },
        v: function() {
        },
        B: function(a, b2, c, d, e) {
          var f = Za(c);
          b2 = N2(b2);
          W(a, {
            name: b2,
            fromWireType: function(g) {
              return !!g;
            },
            toWireType: function(g, k2) {
              return k2 ? d : e;
            },
            argPackAdvance: 8,
            readValueFromPointer: function(g) {
              if (1 === c) var k2 = ja;
              else if (2 === c) k2 = C2;
              else if (4 === c) k2 = D2;
              else throw new TypeError("Unknown boolean type size: " + b2);
              return this.fromWireType(k2[g >> f]);
            },
            V: null
          });
        },
        f: function(a, b2, c, d, e, f, g, k2, m, l, n, p, r) {
          n = N2(n);
          f = Z(e, f);
          k2 && (k2 = Z(g, k2));
          l && (l = Z(m, l));
          r = Z(p, r);
          var u = Aa(n);
          bb(u, function() {
            nb("Cannot construct " + n + " due to unbound types", [d]);
          });
          V([a, b2, c], d ? [d] : [], function(t) {
            t = t[0];
            if (d) {
              var y2 = t.N;
              var B = y2.X;
            } else B = X2.prototype;
            t = Ba(u, function() {
              if (Object.getPrototypeOf(this) !== ba) throw new K("Use 'new' to construct " + n);
              if (void 0 === I2.Y) throw new K(n + " has no accessible constructor");
              var kb = I2.Y[arguments.length];
              if (void 0 === kb) throw new K("Tried to invoke ctor of " + n + " with invalid number of parameters (" + arguments.length + ") - expected (" + Object.keys(I2.Y).toString() + ") parameters instead!");
              return kb.apply(this, arguments);
            });
            var ba = Object.create(B, { constructor: { value: t } });
            t.prototype = ba;
            var I2 = new cb(n, t, ba, r, y2, f, k2, l);
            y2 = new Y2(n, I2, true, false);
            B = new Y2(n + "*", I2, false, false);
            var lb = new Y2(n + " const*", I2, false, true);
            Qa[a] = {
              pointerType: B,
              la: lb
            };
            ib(u, t);
            return [y2, B, lb];
          });
        },
        d: function(a, b2, c, d, e, f, g) {
          var k2 = pb(c, d);
          b2 = N2(b2);
          f = Z(e, f);
          V([], [a], function(m) {
            function l() {
              nb("Cannot call " + n + " due to unbound types", k2);
            }
            m = m[0];
            var n = m.name + "." + b2;
            b2.startsWith("@@") && (b2 = Symbol[b2.substring(2)]);
            var p = m.N.constructor;
            void 0 === p[b2] ? (l.Z = c - 1, p[b2] = l) : (ab(p, b2, n), p[b2].S[c - 1] = l);
            V([], k2, function(r) {
              r = ob(n, [r[0], null].concat(r.slice(1)), null, f, g);
              void 0 === p[b2].S ? (r.Z = c - 1, p[b2] = r) : p[b2].S[c - 1] = r;
              return [];
            });
            return [];
          });
        },
        p: function(a, b2, c, d, e, f) {
          0 < b2 || x();
          var g = pb(
            b2,
            c
          );
          e = Z(d, e);
          V([], [a], function(k2) {
            k2 = k2[0];
            var m = "constructor " + k2.name;
            void 0 === k2.N.Y && (k2.N.Y = []);
            if (void 0 !== k2.N.Y[b2 - 1]) throw new K("Cannot register multiple constructors with identical number of parameters (" + (b2 - 1) + ") for class '" + k2.name + "'! Overload resolution is currently only performed using the parameter count, not actual type info!");
            k2.N.Y[b2 - 1] = () => {
              nb("Cannot construct " + k2.name + " due to unbound types", g);
            };
            V([], g, function(l) {
              l.splice(1, 0, null);
              k2.N.Y[b2 - 1] = ob(m, l, null, e, f);
              return [];
            });
            return [];
          });
        },
        a: function(a, b2, c, d, e, f, g, k2) {
          var m = pb(c, d);
          b2 = N2(b2);
          f = Z(e, f);
          V([], [a], function(l) {
            function n() {
              nb("Cannot call " + p + " due to unbound types", m);
            }
            l = l[0];
            var p = l.name + "." + b2;
            b2.startsWith("@@") && (b2 = Symbol[b2.substring(2)]);
            k2 && l.N.ja.push(b2);
            var r = l.N.X, u = r[b2];
            void 0 === u || void 0 === u.S && u.className !== l.name && u.Z === c - 2 ? (n.Z = c - 2, n.className = l.name, r[b2] = n) : (ab(r, b2, p), r[b2].S[c - 2] = n);
            V([], m, function(t) {
              t = ob(p, t, l, f, g);
              void 0 === r[b2].S ? (t.Z = c - 2, r[b2] = t) : r[b2].S[c - 2] = t;
              return [];
            });
            return [];
          });
        },
        A: function(a, b2) {
          b2 = N2(b2);
          W(
            a,
            { name: b2, fromWireType: function(c) {
              var d = M(c);
              qb(c);
              return d;
            }, toWireType: function(c, d) {
              return Ea(d);
            }, argPackAdvance: 8, readValueFromPointer: Xa, V: null }
          );
        },
        n: function(a, b2, c) {
          c = Za(c);
          b2 = N2(b2);
          W(a, { name: b2, fromWireType: function(d) {
            return d;
          }, toWireType: function(d, e) {
            return e;
          }, argPackAdvance: 8, readValueFromPointer: rb(b2, c), V: null });
        },
        e: function(a, b2, c, d, e) {
          b2 = N2(b2);
          -1 === e && (e = 4294967295);
          e = Za(c);
          var f = (k2) => k2;
          if (0 === d) {
            var g = 32 - 8 * c;
            f = (k2) => k2 << g >>> g;
          }
          c = b2.includes("unsigned") ? function(k2, m) {
            return m >>> 0;
          } : function(k2, m) {
            return m;
          };
          W(a, { name: b2, fromWireType: f, toWireType: c, argPackAdvance: 8, readValueFromPointer: sb(b2, e, 0 !== d), V: null });
        },
        b: function(a, b2, c) {
          function d(f) {
            f >>= 2;
            var g = E2;
            return new e(ia, g[f + 1], g[f]);
          }
          var e = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array][b2];
          c = N2(c);
          W(a, { name: c, fromWireType: d, argPackAdvance: 8, readValueFromPointer: d }, { ua: true });
        },
        o: function(a, b2) {
          b2 = N2(b2);
          var c = "std::string" === b2;
          W(a, { name: b2, fromWireType: function(d) {
            var e = E2[d >> 2], f = d + 4;
            if (c) for (var g = f, k2 = 0; k2 <= e; ++k2) {
              var m = f + k2;
              if (k2 == e || 0 == A[m]) {
                g = g ? z(A, g, m - g) : "";
                if (void 0 === l) var l = g;
                else l += String.fromCharCode(0), l += g;
                g = m + 1;
              }
            }
            else {
              l = Array(e);
              for (k2 = 0; k2 < e; ++k2) l[k2] = String.fromCharCode(A[f + k2]);
              l = l.join("");
            }
            S2(d);
            return l;
          }, toWireType: function(d, e) {
            e instanceof ArrayBuffer && (e = new Uint8Array(e));
            var f, g = "string" == typeof e;
            g || e instanceof Uint8Array || e instanceof Uint8ClampedArray || e instanceof Int8Array || L2("Cannot pass non-string to std::string");
            if (c && g) {
              var k2 = 0;
              for (f = 0; f < e.length; ++f) {
                var m = e.charCodeAt(f);
                127 >= m ? k2++ : 2047 >= m ? k2 += 2 : 55296 <= m && 57343 >= m ? (k2 += 4, ++f) : k2 += 3;
              }
              f = k2;
            } else f = e.length;
            k2 = Ib(4 + f + 1);
            m = k2 + 4;
            E2[k2 >> 2] = f;
            if (c && g) {
              if (g = m, m = f + 1, f = A, 0 < m) {
                m = g + m - 1;
                for (var l = 0; l < e.length; ++l) {
                  var n = e.charCodeAt(l);
                  if (55296 <= n && 57343 >= n) {
                    var p = e.charCodeAt(++l);
                    n = 65536 + ((n & 1023) << 10) | p & 1023;
                  }
                  if (127 >= n) {
                    if (g >= m) break;
                    f[g++] = n;
                  } else {
                    if (2047 >= n) {
                      if (g + 1 >= m) break;
                      f[g++] = 192 | n >> 6;
                    } else {
                      if (65535 >= n) {
                        if (g + 2 >= m) break;
                        f[g++] = 224 | n >> 12;
                      } else {
                        if (g + 3 >= m) break;
                        f[g++] = 240 | n >> 18;
                        f[g++] = 128 | n >> 12 & 63;
                      }
                      f[g++] = 128 | n >> 6 & 63;
                    }
                    f[g++] = 128 | n & 63;
                  }
                }
                f[g] = 0;
              }
            } else if (g) for (g = 0; g < f; ++g) l = e.charCodeAt(g), 255 < l && (S2(m), L2("String has UTF-16 code units that do not fit in 8 bits")), A[m + g] = l;
            else for (g = 0; g < f; ++g) A[m + g] = e[g];
            null !== d && d.push(S2, k2);
            return k2;
          }, argPackAdvance: 8, readValueFromPointer: Xa, V: function(d) {
            S2(d);
          } });
        },
        i: function(a, b2, c) {
          c = N2(c);
          if (2 === b2) {
            var d = tb;
            var e = ub;
            var f = vb;
            var g = () => ka;
            var k2 = 1;
          } else 4 === b2 && (d = wb, e = xb, f = yb, g = () => E2, k2 = 2);
          W(a, { name: c, fromWireType: function(m) {
            for (var l = E2[m >> 2], n = g(), p, r = m + 4, u = 0; u <= l; ++u) {
              var t = m + 4 + u * b2;
              if (u == l || 0 == n[t >> k2]) r = d(r, t - r), void 0 === p ? p = r : (p += String.fromCharCode(0), p += r), r = t + b2;
            }
            S2(m);
            return p;
          }, toWireType: function(m, l) {
            "string" != typeof l && L2("Cannot pass non-string to C++ string type " + c);
            var n = f(l), p = Ib(4 + n + b2);
            E2[p >> 2] = n >> k2;
            e(l, p + 4, n + b2);
            null !== m && m.push(S2, p);
            return p;
          }, argPackAdvance: 8, readValueFromPointer: Xa, V: function(m) {
            S2(m);
          } });
        },
        k: function(a, b2, c, d, e, f) {
          Va[a] = { name: N2(b2), fa: Z(c, d), W: Z(e, f), ia: [] };
        },
        h: function(a, b2, c, d, e, f, g, k2, m, l) {
          Va[a].ia.push({ oa: N2(b2), ta: c, ra: Z(d, e), sa: f, za: g, ya: Z(k2, m), Aa: l });
        },
        C: function(a, b2) {
          b2 = N2(b2);
          W(a, {
            va: true,
            name: b2,
            argPackAdvance: 0,
            fromWireType: function() {
            },
            toWireType: function() {
            }
          });
        },
        s: function(a, b2, c, d, e) {
          a = Bb[a];
          b2 = M(b2);
          c = Ab(c);
          var f = [];
          E2[d >> 2] = Ea(f);
          return a(b2, c, f, e);
        },
        t: function(a, b2, c, d) {
          a = Bb[a];
          b2 = M(b2);
          c = Ab(c);
          a(b2, c, null, d);
        },
        g: qb,
        m: function(a, b2) {
          var c = Db(a, b2), d = c[0];
          b2 = d.name + "_$" + c.slice(1).map(function(g) {
            return g.name;
          }).join("_") + "$";
          var e = Eb[b2];
          if (void 0 !== e) return e;
          var f = Array(a - 1);
          e = Cb((g, k2, m, l) => {
            for (var n = 0, p = 0; p < a - 1; ++p) f[p] = c[p + 1].readValueFromPointer(l + n), n += c[p + 1].argPackAdvance;
            g = g[k2].apply(
              g,
              f
            );
            for (p = 0; p < a - 1; ++p) c[p + 1].ma && c[p + 1].ma(f[p]);
            if (!d.va) return d.toWireType(m, g);
          });
          return Eb[b2] = e;
        },
        D: function(a) {
          4 < a && (J[a].ga += 1);
        },
        r: function(a) {
          var b2 = M(a);
          Wa(b2);
          qb(a);
        },
        c: function() {
          x("");
        },
        x: function(a, b2, c) {
          A.copyWithin(a, b2, b2 + c);
        },
        w: function(a) {
          var b2 = A.length;
          a >>>= 0;
          if (2147483648 < a) return false;
          for (var c = 1; 4 >= c; c *= 2) {
            var d = b2 * (1 + 0.2 / c);
            d = Math.min(d, a + 100663296);
            var e = Math;
            d = Math.max(a, d);
            e = e.min.call(e, 2147483648, d + (65536 - d % 65536) % 65536);
            a: {
              try {
                fa.grow(e - ia.byteLength + 65535 >>> 16);
                na();
                var f = 1;
                break a;
              } catch (g) {
              }
              f = void 0;
            }
            if (f) return true;
          }
          return false;
        },
        z: function() {
          return 52;
        },
        u: function() {
          return 70;
        },
        y: function(a, b2, c, d) {
          for (var e = 0, f = 0; f < c; f++) {
            var g = E2[b2 >> 2], k2 = E2[b2 + 4 >> 2];
            b2 += 8;
            for (var m = 0; m < k2; m++) {
              var l = A[g + m], n = Fb[a];
              0 === l || 10 === l ? ((1 === a ? ea : v)(z(n, 0)), n.length = 0) : n.push(l);
            }
            e += k2;
          }
          E2[d >> 2] = e;
          return 0;
        }
      };
      (function() {
        function a(e) {
          h.asm = e.exports;
          fa = h.asm.E;
          na();
          oa = h.asm.J;
          qa.unshift(h.asm.F);
          F2--;
          h.monitorRunDependencies && h.monitorRunDependencies(F2);
          0 == F2 && (null !== ta && (clearInterval(ta), ta = null), G && (e = G, G = null, e()));
        }
        function b2(e) {
          a(e.instance);
        }
        function c(e) {
          return ya().then(function(f) {
            return WebAssembly.instantiate(f, d);
          }).then(function(f) {
            return f;
          }).then(e, function(f) {
            v("failed to asynchronously prepare wasm: " + f);
            x(f);
          });
        }
        var d = { a: Jb };
        F2++;
        h.monitorRunDependencies && h.monitorRunDependencies(F2);
        if (h.instantiateWasm) try {
          return h.instantiateWasm(
            d,
            a
          );
        } catch (e) {
          v("Module.instantiateWasm callback failed with error: " + e), ca(e);
        }
        (function() {
          return w || "function" != typeof WebAssembly.instantiateStreaming || ua(H) || "function" != typeof fetch ? c(b2) : fetch(H, { credentials: "same-origin" }).then(function(e) {
            return WebAssembly.instantiateStreaming(e, d).then(b2, function(f) {
              v("wasm streaming compile failed: " + f);
              v("falling back to ArrayBuffer instantiation");
              return c(b2);
            });
          });
        })().catch(ca);
        return {};
      })();
      h.___wasm_call_ctors = function() {
        return (h.___wasm_call_ctors = h.asm.F).apply(null, arguments);
      };
      var Ka = h.___getTypeName = function() {
        return (Ka = h.___getTypeName = h.asm.G).apply(null, arguments);
      };
      h.__embind_initialize_bindings = function() {
        return (h.__embind_initialize_bindings = h.asm.H).apply(null, arguments);
      };
      var Ib = h._malloc = function() {
        return (Ib = h._malloc = h.asm.I).apply(null, arguments);
      }, S2 = h._free = function() {
        return (S2 = h._free = h.asm.K).apply(null, arguments);
      };
      h.dynCall_jiji = function() {
        return (h.dynCall_jiji = h.asm.L).apply(null, arguments);
      };
      var Kb;
      G = function Lb() {
        Kb || Mb();
        Kb || (G = Lb);
      };
      function Mb() {
        function a() {
          if (!Kb && (Kb = true, h.calledRun = true, !ha)) {
            za(qa);
            aa(h);
            if (h.onRuntimeInitialized) h.onRuntimeInitialized();
            if (h.postRun) for ("function" == typeof h.postRun && (h.postRun = [h.postRun]); h.postRun.length; ) {
              var b2 = h.postRun.shift();
              ra.unshift(b2);
            }
            za(ra);
          }
        }
        if (!(0 < F2)) {
          if (h.preRun) for ("function" == typeof h.preRun && (h.preRun = [h.preRun]); h.preRun.length; ) sa();
          za(pa);
          0 < F2 || (h.setStatus ? (h.setStatus("Running..."), setTimeout(function() {
            setTimeout(function() {
              h.setStatus("");
            }, 1);
            a();
          }, 1)) : a());
        }
      }
      if (h.preInit) for ("function" == typeof h.preInit && (h.preInit = [h.preInit]); 0 < h.preInit.length; ) h.preInit.pop()();
      Mb();
      return loadYoga3.ready;
    });
  })();
  var yoga_wasm_base64_esm_default = loadYoga;

  // node_modules/yoga-layout/dist/src/generated/YGEnums.js
  var Align = /* @__PURE__ */ (function(Align2) {
    Align2[Align2["Auto"] = 0] = "Auto";
    Align2[Align2["FlexStart"] = 1] = "FlexStart";
    Align2[Align2["Center"] = 2] = "Center";
    Align2[Align2["FlexEnd"] = 3] = "FlexEnd";
    Align2[Align2["Stretch"] = 4] = "Stretch";
    Align2[Align2["Baseline"] = 5] = "Baseline";
    Align2[Align2["SpaceBetween"] = 6] = "SpaceBetween";
    Align2[Align2["SpaceAround"] = 7] = "SpaceAround";
    Align2[Align2["SpaceEvenly"] = 8] = "SpaceEvenly";
    return Align2;
  })({});
  var BoxSizing = /* @__PURE__ */ (function(BoxSizing2) {
    BoxSizing2[BoxSizing2["BorderBox"] = 0] = "BorderBox";
    BoxSizing2[BoxSizing2["ContentBox"] = 1] = "ContentBox";
    return BoxSizing2;
  })({});
  var Dimension = /* @__PURE__ */ (function(Dimension2) {
    Dimension2[Dimension2["Width"] = 0] = "Width";
    Dimension2[Dimension2["Height"] = 1] = "Height";
    return Dimension2;
  })({});
  var Direction = /* @__PURE__ */ (function(Direction2) {
    Direction2[Direction2["Inherit"] = 0] = "Inherit";
    Direction2[Direction2["LTR"] = 1] = "LTR";
    Direction2[Direction2["RTL"] = 2] = "RTL";
    return Direction2;
  })({});
  var Display = /* @__PURE__ */ (function(Display2) {
    Display2[Display2["Flex"] = 0] = "Flex";
    Display2[Display2["None"] = 1] = "None";
    Display2[Display2["Contents"] = 2] = "Contents";
    return Display2;
  })({});
  var Edge = /* @__PURE__ */ (function(Edge2) {
    Edge2[Edge2["Left"] = 0] = "Left";
    Edge2[Edge2["Top"] = 1] = "Top";
    Edge2[Edge2["Right"] = 2] = "Right";
    Edge2[Edge2["Bottom"] = 3] = "Bottom";
    Edge2[Edge2["Start"] = 4] = "Start";
    Edge2[Edge2["End"] = 5] = "End";
    Edge2[Edge2["Horizontal"] = 6] = "Horizontal";
    Edge2[Edge2["Vertical"] = 7] = "Vertical";
    Edge2[Edge2["All"] = 8] = "All";
    return Edge2;
  })({});
  var Errata = /* @__PURE__ */ (function(Errata2) {
    Errata2[Errata2["None"] = 0] = "None";
    Errata2[Errata2["StretchFlexBasis"] = 1] = "StretchFlexBasis";
    Errata2[Errata2["AbsolutePositionWithoutInsetsExcludesPadding"] = 2] = "AbsolutePositionWithoutInsetsExcludesPadding";
    Errata2[Errata2["AbsolutePercentAgainstInnerSize"] = 4] = "AbsolutePercentAgainstInnerSize";
    Errata2[Errata2["All"] = 2147483647] = "All";
    Errata2[Errata2["Classic"] = 2147483646] = "Classic";
    return Errata2;
  })({});
  var ExperimentalFeature = /* @__PURE__ */ (function(ExperimentalFeature2) {
    ExperimentalFeature2[ExperimentalFeature2["WebFlexBasis"] = 0] = "WebFlexBasis";
    return ExperimentalFeature2;
  })({});
  var FlexDirection = /* @__PURE__ */ (function(FlexDirection2) {
    FlexDirection2[FlexDirection2["Column"] = 0] = "Column";
    FlexDirection2[FlexDirection2["ColumnReverse"] = 1] = "ColumnReverse";
    FlexDirection2[FlexDirection2["Row"] = 2] = "Row";
    FlexDirection2[FlexDirection2["RowReverse"] = 3] = "RowReverse";
    return FlexDirection2;
  })({});
  var Gutter = /* @__PURE__ */ (function(Gutter2) {
    Gutter2[Gutter2["Column"] = 0] = "Column";
    Gutter2[Gutter2["Row"] = 1] = "Row";
    Gutter2[Gutter2["All"] = 2] = "All";
    return Gutter2;
  })({});
  var Justify = /* @__PURE__ */ (function(Justify2) {
    Justify2[Justify2["FlexStart"] = 0] = "FlexStart";
    Justify2[Justify2["Center"] = 1] = "Center";
    Justify2[Justify2["FlexEnd"] = 2] = "FlexEnd";
    Justify2[Justify2["SpaceBetween"] = 3] = "SpaceBetween";
    Justify2[Justify2["SpaceAround"] = 4] = "SpaceAround";
    Justify2[Justify2["SpaceEvenly"] = 5] = "SpaceEvenly";
    return Justify2;
  })({});
  var LogLevel = /* @__PURE__ */ (function(LogLevel2) {
    LogLevel2[LogLevel2["Error"] = 0] = "Error";
    LogLevel2[LogLevel2["Warn"] = 1] = "Warn";
    LogLevel2[LogLevel2["Info"] = 2] = "Info";
    LogLevel2[LogLevel2["Debug"] = 3] = "Debug";
    LogLevel2[LogLevel2["Verbose"] = 4] = "Verbose";
    LogLevel2[LogLevel2["Fatal"] = 5] = "Fatal";
    return LogLevel2;
  })({});
  var MeasureMode = /* @__PURE__ */ (function(MeasureMode2) {
    MeasureMode2[MeasureMode2["Undefined"] = 0] = "Undefined";
    MeasureMode2[MeasureMode2["Exactly"] = 1] = "Exactly";
    MeasureMode2[MeasureMode2["AtMost"] = 2] = "AtMost";
    return MeasureMode2;
  })({});
  var NodeType = /* @__PURE__ */ (function(NodeType2) {
    NodeType2[NodeType2["Default"] = 0] = "Default";
    NodeType2[NodeType2["Text"] = 1] = "Text";
    return NodeType2;
  })({});
  var Overflow = /* @__PURE__ */ (function(Overflow2) {
    Overflow2[Overflow2["Visible"] = 0] = "Visible";
    Overflow2[Overflow2["Hidden"] = 1] = "Hidden";
    Overflow2[Overflow2["Scroll"] = 2] = "Scroll";
    return Overflow2;
  })({});
  var PositionType = /* @__PURE__ */ (function(PositionType2) {
    PositionType2[PositionType2["Static"] = 0] = "Static";
    PositionType2[PositionType2["Relative"] = 1] = "Relative";
    PositionType2[PositionType2["Absolute"] = 2] = "Absolute";
    return PositionType2;
  })({});
  var Unit = /* @__PURE__ */ (function(Unit2) {
    Unit2[Unit2["Undefined"] = 0] = "Undefined";
    Unit2[Unit2["Point"] = 1] = "Point";
    Unit2[Unit2["Percent"] = 2] = "Percent";
    Unit2[Unit2["Auto"] = 3] = "Auto";
    return Unit2;
  })({});
  var Wrap = /* @__PURE__ */ (function(Wrap2) {
    Wrap2[Wrap2["NoWrap"] = 0] = "NoWrap";
    Wrap2[Wrap2["Wrap"] = 1] = "Wrap";
    Wrap2[Wrap2["WrapReverse"] = 2] = "WrapReverse";
    return Wrap2;
  })({});
  var constants = {
    ALIGN_AUTO: Align.Auto,
    ALIGN_FLEX_START: Align.FlexStart,
    ALIGN_CENTER: Align.Center,
    ALIGN_FLEX_END: Align.FlexEnd,
    ALIGN_STRETCH: Align.Stretch,
    ALIGN_BASELINE: Align.Baseline,
    ALIGN_SPACE_BETWEEN: Align.SpaceBetween,
    ALIGN_SPACE_AROUND: Align.SpaceAround,
    ALIGN_SPACE_EVENLY: Align.SpaceEvenly,
    BOX_SIZING_BORDER_BOX: BoxSizing.BorderBox,
    BOX_SIZING_CONTENT_BOX: BoxSizing.ContentBox,
    DIMENSION_WIDTH: Dimension.Width,
    DIMENSION_HEIGHT: Dimension.Height,
    DIRECTION_INHERIT: Direction.Inherit,
    DIRECTION_LTR: Direction.LTR,
    DIRECTION_RTL: Direction.RTL,
    DISPLAY_FLEX: Display.Flex,
    DISPLAY_NONE: Display.None,
    DISPLAY_CONTENTS: Display.Contents,
    EDGE_LEFT: Edge.Left,
    EDGE_TOP: Edge.Top,
    EDGE_RIGHT: Edge.Right,
    EDGE_BOTTOM: Edge.Bottom,
    EDGE_START: Edge.Start,
    EDGE_END: Edge.End,
    EDGE_HORIZONTAL: Edge.Horizontal,
    EDGE_VERTICAL: Edge.Vertical,
    EDGE_ALL: Edge.All,
    ERRATA_NONE: Errata.None,
    ERRATA_STRETCH_FLEX_BASIS: Errata.StretchFlexBasis,
    ERRATA_ABSOLUTE_POSITION_WITHOUT_INSETS_EXCLUDES_PADDING: Errata.AbsolutePositionWithoutInsetsExcludesPadding,
    ERRATA_ABSOLUTE_PERCENT_AGAINST_INNER_SIZE: Errata.AbsolutePercentAgainstInnerSize,
    ERRATA_ALL: Errata.All,
    ERRATA_CLASSIC: Errata.Classic,
    EXPERIMENTAL_FEATURE_WEB_FLEX_BASIS: ExperimentalFeature.WebFlexBasis,
    FLEX_DIRECTION_COLUMN: FlexDirection.Column,
    FLEX_DIRECTION_COLUMN_REVERSE: FlexDirection.ColumnReverse,
    FLEX_DIRECTION_ROW: FlexDirection.Row,
    FLEX_DIRECTION_ROW_REVERSE: FlexDirection.RowReverse,
    GUTTER_COLUMN: Gutter.Column,
    GUTTER_ROW: Gutter.Row,
    GUTTER_ALL: Gutter.All,
    JUSTIFY_FLEX_START: Justify.FlexStart,
    JUSTIFY_CENTER: Justify.Center,
    JUSTIFY_FLEX_END: Justify.FlexEnd,
    JUSTIFY_SPACE_BETWEEN: Justify.SpaceBetween,
    JUSTIFY_SPACE_AROUND: Justify.SpaceAround,
    JUSTIFY_SPACE_EVENLY: Justify.SpaceEvenly,
    LOG_LEVEL_ERROR: LogLevel.Error,
    LOG_LEVEL_WARN: LogLevel.Warn,
    LOG_LEVEL_INFO: LogLevel.Info,
    LOG_LEVEL_DEBUG: LogLevel.Debug,
    LOG_LEVEL_VERBOSE: LogLevel.Verbose,
    LOG_LEVEL_FATAL: LogLevel.Fatal,
    MEASURE_MODE_UNDEFINED: MeasureMode.Undefined,
    MEASURE_MODE_EXACTLY: MeasureMode.Exactly,
    MEASURE_MODE_AT_MOST: MeasureMode.AtMost,
    NODE_TYPE_DEFAULT: NodeType.Default,
    NODE_TYPE_TEXT: NodeType.Text,
    OVERFLOW_VISIBLE: Overflow.Visible,
    OVERFLOW_HIDDEN: Overflow.Hidden,
    OVERFLOW_SCROLL: Overflow.Scroll,
    POSITION_TYPE_STATIC: PositionType.Static,
    POSITION_TYPE_RELATIVE: PositionType.Relative,
    POSITION_TYPE_ABSOLUTE: PositionType.Absolute,
    UNIT_UNDEFINED: Unit.Undefined,
    UNIT_POINT: Unit.Point,
    UNIT_PERCENT: Unit.Percent,
    UNIT_AUTO: Unit.Auto,
    WRAP_NO_WRAP: Wrap.NoWrap,
    WRAP_WRAP: Wrap.Wrap,
    WRAP_WRAP_REVERSE: Wrap.WrapReverse
  };
  var YGEnums_default = constants;

  // node_modules/yoga-layout/dist/src/wrapAssembly.js
  function wrapAssembly(lib) {
    function patch(prototype, name, fn2) {
      const original = prototype[name];
      prototype[name] = function() {
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        return fn2.call(this, original, ...args);
      };
    }
    for (const fnName of ["setPosition", "setMargin", "setFlexBasis", "setWidth", "setHeight", "setMinWidth", "setMinHeight", "setMaxWidth", "setMaxHeight", "setPadding", "setGap"]) {
      const methods = {
        [Unit.Point]: lib.Node.prototype[fnName],
        [Unit.Percent]: lib.Node.prototype[`${fnName}Percent`],
        [Unit.Auto]: lib.Node.prototype[`${fnName}Auto`]
      };
      patch(lib.Node.prototype, fnName, function(original) {
        for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
          args[_key2 - 1] = arguments[_key2];
        }
        const value = args.pop();
        let unit, asNumber;
        if (value === "auto") {
          unit = Unit.Auto;
          asNumber = void 0;
        } else if (typeof value === "object") {
          unit = value.unit;
          asNumber = value.valueOf();
        } else {
          unit = typeof value === "string" && value.endsWith("%") ? Unit.Percent : Unit.Point;
          asNumber = parseFloat(value);
          if (value !== void 0 && !Number.isNaN(value) && Number.isNaN(asNumber)) {
            throw new Error(`Invalid value ${value} for ${fnName}`);
          }
        }
        if (!methods[unit]) throw new Error(`Failed to execute "${fnName}": Unsupported unit '${value}'`);
        if (asNumber !== void 0) {
          return methods[unit].call(this, ...args, asNumber);
        } else {
          return methods[unit].call(this, ...args);
        }
      });
    }
    function wrapMeasureFunction(measureFunction) {
      return lib.MeasureCallback.implement({
        measure: function() {
          const {
            width,
            height
          } = measureFunction(...arguments);
          return {
            width: width ?? NaN,
            height: height ?? NaN
          };
        }
      });
    }
    patch(lib.Node.prototype, "setMeasureFunc", function(original, measureFunc) {
      if (measureFunc) {
        return original.call(this, wrapMeasureFunction(measureFunc));
      } else {
        return this.unsetMeasureFunc();
      }
    });
    function wrapDirtiedFunc(dirtiedFunction) {
      return lib.DirtiedCallback.implement({
        dirtied: dirtiedFunction
      });
    }
    patch(lib.Node.prototype, "setDirtiedFunc", function(original, dirtiedFunc) {
      original.call(this, wrapDirtiedFunc(dirtiedFunc));
    });
    patch(lib.Config.prototype, "free", function() {
      lib.Config.destroy(this);
    });
    patch(lib.Node, "create", (_, config) => {
      return config ? lib.Node.createWithConfig(config) : lib.Node.createDefault();
    });
    patch(lib.Node.prototype, "free", function() {
      lib.Node.destroy(this);
    });
    patch(lib.Node.prototype, "freeRecursive", function() {
      for (let t = 0, T2 = this.getChildCount(); t < T2; ++t) {
        this.getChild(0).freeRecursive();
      }
      this.free();
    });
    patch(lib.Node.prototype, "calculateLayout", function(original) {
      let width = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : NaN;
      let height = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : NaN;
      let direction = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : Direction.LTR;
      return original.call(this, width, height, direction);
    });
    return {
      Config: lib.Config,
      Node: lib.Node,
      ...YGEnums_default
    };
  }

  // node_modules/yoga-layout/dist/src/load.js
  async function loadYoga2() {
    return wrapAssembly(await yoga_wasm_base64_esm_default());
  }

  // node_modules/uxml-preview/dist/index.js
  var Fe = "runtime";
  var vn = "6000.0.40f1";
  var ht = {
    editor: vn,
    runtime: "6000.3.25f1"
  };
  var Ft = "UXML";
  var Lt = `
.unity-base-slider { flex-shrink: 0; }
.unity-base-slider--horizontal { flex-direction: row; }
.unity-base-slider__input { flex-grow: 1; flex-shrink: 0; }
.unity-base-slider--horizontal .unity-base-slider__input { flex-direction: row; }
.unity-base-slider__drag-container { flex-grow: 1; }
.unity-base-slider__dragger-border { width: 0; height: 0; }
.unity-base-slider__text-field { margin: 0 0 0 4px; }
`;
  var kn = `
.unity-base-slider { margin: 1px 3px; }
.unity-base-slider__label { min-width: 120px; margin-right: 2px; padding-top: 2px; color: #c4c4c4; }
.unity-base-slider--horizontal .unity-base-slider__drag-container { min-width: 20px; }
.unity-base-slider__tracker { background-color: #5e5e5e; margin: 2px 1px 2px 0; }
.unity-base-slider--horizontal .unity-base-slider__tracker { height: 2px; top: 6px; }
.unity-base-slider__dragger { width: 10px; height: 10px; border-width: 1px; border-color: #999999; background-color: #999999; border-radius: 5px; }
.unity-base-slider--horizontal .unity-base-slider__dragger { margin-top: -2px; }
.unity-base-slider__dragger-border { position: absolute; margin-left: -4px; background-color: rgba(16,111,205,0.5); border-radius: 8px; }
.unity-base-slider__text-field { width: 50px; }
.unity-base-slider__tracker:disabled { background-color: #575757; }
.unity-base-slider__dragger:disabled { background-color: #666666; border-color: #666666; }
.unity-base-slider--vertical { flex-direction: column; margin: 1px; padding-left: 4px; width: 20px; }
.unity-base-slider--vertical .unity-base-slider__drag-container { min-height: 20px; }
.unity-base-slider--vertical .unity-base-slider__tracker { position: absolute; width: 2px; left: 4px; top: 0; bottom: 0; }
.unity-base-slider--vertical .unity-base-slider__dragger-border { margin-top: -4px; }
`;
  var _n = `
.unity-base-slider { margin: 2px 4px; }
.unity-base-slider--horizontal { min-height: 24px; }
.unity-base-slider__label { min-width: 150px; }
.unity-base-slider__tracker { position: absolute; border-width: 1px; border-color: #646464; background-color: #7e7e7e; }
.unity-base-slider--horizontal .unity-base-slider__tracker { left: 0; right: 0; top: 50%; height: 6px; margin-top: -3px; }
.unity-base-slider__dragger { position: absolute; border-width: 1px; border-color: #646464; background-color: #f0f0f0; }
.unity-base-slider--horizontal .unity-base-slider__dragger { width: 8px; height: 24px; top: 50%; margin-top: -12px; }
.unity-base-slider__text-field { width: 55px; }
.unity-base-slider__dragger:disabled { background-color: #808080; border-color: #7e7e7e; }
.unity-base-slider--vertical { flex-direction: column; margin: 2px 1px; min-width: 24px; width: 40px; }
.unity-base-slider--vertical .unity-base-slider__tracker { top: 0; bottom: 0; left: 50%; width: 6px; margin-left: -3px; }
.unity-base-slider--vertical .unity-base-slider__dragger { width: 24px; height: 8px; left: 50%; margin-left: -12px; }
`;
  var jt = `
.unity-toggle, .unity-radio-button { flex-direction: row; flex-shrink: 0; }
.unity-toggle__input, .unity-radio-button__input { flex-direction: row; flex-grow: 1; flex-shrink: 0; }
.unity-toggle__label, .unity-radio-button__label { white-space: nowrap; text-overflow: ellipsis; }
.unity-toggle__text, .unity-radio-button__text { align-self: center; margin-top: 0; margin-left: 1px; white-space: nowrap; }
.unity-toggle__checkmark, .unity-radio-button__checkmark-background, .unity-radio-button__checkmark { align-self: center; flex-shrink: 0; }
/* Unchecked dumps resolve display: None; Yoga keeps its zero box at the background origin. */
.unity-radio-button__checkmark { display: none; width: 0; height: 0; }
.unity-radio-button__input:checked .unity-radio-button__checkmark { display: flex; }
`;
  var Sn = `
.unity-toggle, .unity-radio-button { margin: 2px 4px; }
.unity-radio-button { margin-bottom: 3px; }
.unity-toggle__label, .unity-radio-button__label { min-width: 150px; }
.unity-radio-button__label { padding-top: 0; padding-bottom: 0; }
.unity-toggle:focus > .unity-toggle__label, .unity-radio-button:focus > .unity-radio-button__label { color: #00526a; }
.unity-toggle__checkmark, .unity-radio-button__checkmark-background { width: 24px; height: 24px; border-width: 1px; border-color: #646464; background-color: #f0f0f0; }
.unity-toggle__checkmark { -unity-background-image-tint-color: #323232; }
/* e-toggle t-focus: only the owner is focused; e-radio r-focus keeps its base border. */
.unity-toggle:focus .unity-toggle__checkmark { border-color: #006aa6; }
/* e-disabled: forced radio state colours both parts; Toggle keys on the part's own state. */
.unity-toggle__checkmark:disabled, .unity-radio-button:disabled .unity-radio-button__checkmark-background { background-color: #959595; border-color: #7e7e7e; }
.unity-radio-button__checkmark-background { border-radius: 12px; padding-top: 5px; }
.unity-radio-button__checkmark { border-radius: 6px; background-color: #323232; }
.unity-radio-button:disabled .unity-radio-button__checkmark { background-color: #000000; }
.unity-radio-button__input:checked .unity-radio-button__checkmark { width: 12px; height: 12px; }
`;
  var $n = `
.unity-toggle, .unity-radio-button { margin: 1px 3px 3px 3px; }
.unity-toggle__label, .unity-radio-button__label { min-width: 120px; margin-right: 2px; color: #c4c4c4; }
.unity-toggle:focus > .unity-toggle__label, .unity-radio-button:focus > .unity-radio-button__label { color: #81b4ff; }
.unity-toggle__text { flex-grow: 1; }
.unity-toggle__checkmark { width: 14px; height: 14px; }
.unity-radio-button__checkmark-background { width: 12px; height: 12px; border-radius: 6px; margin-right: 2px; padding-top: 2px; border-width: 1px; border-color: #212121; background-color: #2a2a2a; }
.unity-radio-button__checkmark { border-radius: 3px; background-color: #c4c4c4; }
.unity-radio-button__input:checked .unity-radio-button__checkmark { width: 6px; height: 6px; }
`;
  var Dt = `
.unity-progress-bar { flex-shrink: 0; }
.unity-progress-bar__background { border-width: 1px; }
.unity-progress-bar__progress { position: absolute; left: 0; top: 0; bottom: 0; }
.unity-progress-bar__title-container { flex-grow: 1; flex-direction: row; justify-content: center; }
.unity-progress-bar__title { white-space: nowrap; -unity-text-align: middle-center; }
`;
  var Tn = `
.unity-progress-bar { margin: 4px; }
.unity-progress-bar__container { min-height: 24px; max-height: 24px; }
.unity-progress-bar__background { flex-grow: 1; border-color: #808080; background-color: #bcbcbc; }
.unity-progress-bar__progress { margin: 2px; background-color: #e7e7e7; }
.unity-progress-bar__title { margin: 0; padding: 10px 12px; }
`;
  var En = `
.unity-progress-bar { margin: 1px 3px; padding-bottom: 1px; }
.unity-progress-bar__background { height: 19px; border-color: #252525; background-color: #303030; }
.unity-progress-bar__progress { background-color: #2c5d87; }
.unity-progress-bar__title { margin: 1px 0; flex-grow: 1; color: #ffffff; }
`;
  var In = `${Ft} {
  font-size: 12px;
  color: #d2d2d2;
}
.unity-disabled { opacity: 0.5; }
.unity-label {
  white-space: nowrap;
  margin: 0;
  padding: 0 2px 0 1px;
  flex-shrink: 0;
}
/* Unity evidence: tests/layout/unity/6000.3.25f1/probe-editor-070/c07-TextField.json
   and c-textfield.json: field, label, input, multiline wrapper and inner text. */
.unity-base-text-field {
  margin: 1px 3px;
  flex-direction: row;
  flex-shrink: 0;
  white-space: nowrap;
}
.unity-text-field__label {
  min-width: 120px;
  margin-right: 2px; padding-top: 2px; color: #c4c4c4;
}
.unity-base-text-field__input {
  flex-direction: row;
  flex-grow: 1;
  flex-shrink: 1;
  padding: 1px 2px 0 2px;
  border-width: 1px;
  border-color: #212121;
  border-top-color: #0d0d0d;
  background-color: #2a2a2a;
  overflow: hidden;
}
.unity-base-text-field__multiline-container { flex-grow: 1; flex-shrink: 0; }
.unity-text-element--inner-input-field-component {
  padding: 0 2px;
  flex-grow: 1;
  flex-shrink: 0;
}
/* Unity evidence: tests/layout/unity/6000.3.25f1/probe-editor-070/c-textfield.json:
   placeholder colour inherits into the inner text; disabled is inherited state. */
.unity-base-text-field__input--placeholder { color: #a6a6a6; }
/* Unity evidence: tests/layout/unity/6000.3.25f1/probe-editor-070/c07-states.json. */
.unity-base-text-field:hover > .unity-base-text-field__input { border-color: #656565; }
.unity-base-text-field:focus > .unity-base-text-field__input { border-color: #3a79bb; }
/* Measured: probe-editor-070/g-settings-states.json, player-name/Label[0]. */
.unity-base-text-field:focus > .unity-base-text-field__label { color: #81b4ff; }
.unity-group-box {
  margin: 6px 3px 1px 3px;
  padding: 5px 0 5px 3px;
  flex-shrink: 0;
}
.unity-group-box__label { margin-top: -5px; margin-bottom: 5px; }
.unity-box {
  border-width: 1px;
  border-color: transparent;
  background-color: #2828284d;
}
.unity-button {
  white-space: nowrap;
  margin: 1px 3px;
  padding: 1px 6px;
  border-width: 1px;
  border-radius: 3px;
  background-color: #585858;
  color: #eeeeee;
  border-color: #303030;
  border-bottom-color: #242424;
  -unity-text-align: middle-center;
  flex-shrink: 0;
}
.unity-button:hover { background-color: #676767; }
.unity-button:hover:active {
  background-color: #46607c;
  border-color: #242424;
  border-top-color: #0d0d0d;
}
.unity-button:focus { border-color: #7baefa; }
${Lt}${kn}${jt}${$n}${Dt}${En}`;
  var Mn = "6000.7.0f1";
  var zt = {
    editor: In,
    runtime: `${Ft} {
  font-size: 14px;
  color: #1b1b1b;
  -unity-text-generator: advanced;
}
.unity-disabled { opacity: 0.5; }
.unity-label {
  white-space: nowrap;
  margin: 4px 4px 2px 2px;
  padding: 4px 2px 4px 1px;
  flex-shrink: 0;
}
/* Unity evidence: tests/layout/unity/6000.3.25f1/probe-panel/c07-TextField.json
   and c-textfield.json: field, label, input, multiline wrapper and inner text. */
.unity-base-text-field {
  margin: 2px 4px;
  flex-direction: row;
  flex-shrink: 0;
  white-space: nowrap;
}
.unity-text-field__label {
  min-width: 150px;

}
.unity-base-text-field__input {
  flex-direction: row;
  flex-grow: 1;
  flex-shrink: 1;
  padding: 10px;
  border-width: 1px;
  border-color: #646464;

  background-color: #f0f0f0;
  overflow: hidden;
}
.unity-base-text-field__multiline-container { flex-grow: 1; flex-shrink: 0; }
.unity-text-element--inner-input-field-component {
  padding: 0 2px;
  flex-grow: 1;
  flex-shrink: 0;
}
/* Unity evidence: tests/layout/unity/6000.3.25f1/probe-panel/c-textfield.json:
   placeholder colour inherits into the inner text; disabled is inherited state. */
.unity-base-text-field__input--placeholder { color: #585858; }
.unity-base-text-field__input:disabled { background-color: #d1d1d1; }
/* Unity evidence: tests/layout/unity/6000.3.25f1/probe-panel/c07-states.json. */
.unity-base-text-field:hover > .unity-base-text-field__input { border-color: #323232; }
.unity-base-text-field:focus > .unity-base-text-field__input { border-color: #006aa6; }
/* Measured: probe-panel/g-settings-states.json, player-name/Label[0]. */
.unity-base-text-field:focus > .unity-base-text-field__label { color: #00526a; }
.unity-group-box {
  margin: 6px 4px 2px 4px;
  padding: 5px 0 5px 3px;
  flex-shrink: 0;
}
.unity-group-box__label { margin-top: -5px; margin-bottom: 5px; }
.unity-box {
  border-width: 1px;
  border-color: #555555;
  background-color: #dedede;
}
.unity-button {
  white-space: nowrap;
  margin: 2px 4px;
  padding: 10px 12px;
  border-width: 1px;
  border-radius: 0;
  background-color: #bcbcbc;
  color: #1b1b1b;
  border-color: #959595;
  -unity-text-align: middle-center;
  flex-shrink: 0;
}
.unity-button:hover {
  background-color: #d1d1d1;
  border-color: #808080;
}
.unity-button:hover:active {
  background-color: #959595;
  border-color: #646464;
}
.unity-button:focus { border-color: #006aa6; }
.unity-button:disabled {
  background-color: #959595;
  border-color: #7e7e7e;
}
${Lt}${_n}${jt}${Sn}${Dt}${Tn}`
  };
  var An = { editor: 13, runtime: 24 };
  function On(e, n = Fe) {
    return e ? An[n] : 0;
  }
  function re(e) {
    const n = (t, i) => !Number.isInteger(t) || t < 0 || t > 1114111 || t >= 55296 && t <= 57343 ? i : String.fromCodePoint(t);
    return e.replace(/&#x([0-9a-f]+);/gi, (t, i) => n(parseInt(i, 16), t)).replace(/&#(\d+);/g, (t, i) => n(Number(i), t)).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
  }
  function me(e) {
    const n = e == null ? void 0 : e.toLowerCase();
    return n === "true" ? true : n === "false" ? false : void 0;
  }
  function Ut(e) {
    return (e == null ? void 0 : e.toLowerCase()) === "vertical";
  }
  function Te(e) {
    const n = (p) => {
      var c;
      return (c = e.attributes.find((h) => h.name === p)) == null ? void 0 : c.value;
    }, t = (p, c) => {
      const h = Number(n(p) ?? c);
      return Number.isFinite(h) ? h : c;
    }, i = t("low-value", 0), r = t("high-value", e.name.local === "ProgressBar" ? 100 : 10), o = e.name.local === "ProgressBar" ? 0 : i, s2 = n("value"), a = Number(s2 ?? o), d = Number.isNaN(a) || e.name.local === "SliderInt" && Number.isFinite(a) && !Number.isInteger(a), g = Math.min(Math.max(i, r), Math.max(Math.min(i, r), d ? o : a));
    return { low: i, high: r, value: g, invalid: d };
  }
  var Pt = {
    // VisualElement is the base class and carries no class of its own.
    VisualElement: { hasText: false, classes: [], parts: [] },
    // Measured: probe-editor-070/c07-GroupBox.json (6000.0.40f1) and
    // probe-panel/c07-GroupBox.json (6000.3.25f1): unnamed leading Label.
    GroupBox: {
      hasText: false,
      classes: ["unity-group-box"],
      parts: [{
        name: "unity-group-box__label",
        kind: "leading-text",
        classes: ["unity-text-element", "unity-label", "unity-group-box__label"],
        style: {}
      }]
    },
    // Measured: c07-TextElement.json, c07-RepeatButton.json and f-states.json (both 6.3 themes).
    TextElement: { hasText: true, classes: ["unity-text-element"], parts: [] },
    RepeatButton: { hasText: true, classes: ["unity-text-element", "unity-repeat-button"], parts: [] },
    // Measured: c07-ProgressBar.json and f-states.json (both 6.3 themes); file children stay on owner.
    ProgressBar: {
      hasText: false,
      classes: ["unity-progress-bar"],
      fileChildrenHost: "owner",
      parts: [
        { name: "unity-progress-bar", parent: null, classes: ["unity-progress-bar__container"], style: {} },
        { name: "unity-progress-bar__background", parent: 0, unnamed: true, classes: ["unity-progress-bar__background"], style: {} },
        { name: "unity-progress-bar__progress", parent: 1, unnamed: true, classes: ["unity-progress-bar__progress"], style: {} },
        { name: "unity-progress-bar__title-container", parent: 1, unnamed: true, classes: ["unity-progress-bar__title-container"], style: {} },
        {
          name: "unity-progress-bar__title",
          parent: 3,
          unnamed: true,
          kind: "text",
          textAttribute: "title",
          typeName: "Label",
          classes: ["unity-text-element", "unity-label", "unity-progress-bar__title"],
          style: {}
        }
      ]
    },
    Toggle: { hasText: false, classes: [], parts: [] },
    RadioButton: { hasText: false, classes: [], parts: [] },
    Slider: { hasText: false, classes: [], parts: [] },
    SliderInt: { hasText: false, classes: [], parts: [] },
    TextField: { hasText: false, classes: ["unity-base-field", "unity-base-text-field", "unity-text-field"], parts: [] },
    Box: { hasText: false, classes: ["unity-box"], parts: [] },
    // Measured: a2-hook.json in both versions' panel/editor probes.
    Label: { hasText: true, classes: ["unity-text-element", "unity-label"], parts: [] },
    Button: { hasText: true, classes: ["unity-text-element", "unity-button"], parts: [] },
    // render/images.ts resolves the foreground before Yoga. A texture assigned
    // only from C# has no source path in the document.
    Image: { hasText: false, classes: ["unity-image"], parts: [] },
    /**
     * Four elements from one tag. The names below are observed in
     * `tests/golden/unity/scrollview-*.json`, not taken from documentation — the
     * middle one, `unity-content-and-vertical-scroll-container`, is not in
     * Unity's manual diagram at all and was found by dumping.
     *
     * The styles are inference, unlike the names: they are how this renderer
     * reproduces the measured geometry, and the three `scrollview-*` golden cases
     * are what decides whether the inference is right.
     */
    ScrollView: {
      hasText: false,
      classes: ["unity-scroll-view"],
      parts: [
        // Fills the ScrollView's content box, and lays the viewport out beside
        // the vertical scrollbar — hence row.
        {
          name: "unity-content-and-vertical-scroll-container",
          style: { "flex-grow": "1", "flex-direction": "row" }
        },
        // What actually clips. Takes whatever width the scrollbar leaves.
        { name: "unity-content-viewport", style: { "flex-grow": "1", overflow: "hidden" } },
        // `flex-shrink: 0` is the whole reason a ScrollView is not one box:
        // this grows to the content's height instead of being squeezed into the
        // viewport's, so children keep their sizes and the viewport crops them.
        // Without it three 60px children in a 100px view come out 33/34/33.
        { name: "unity-content-container", style: { "flex-shrink": "0" } }
      ]
    }
  };
  var Ue = { hasText: false, classes: [], parts: [] };
  var Nn = "UXML";
  var Cn = /* @__PURE__ */ new Set(["Style", "Template", "AttributeOverrides", "Bindings", "Columns"]);
  function fe(e) {
    return Cn.has(e.name.local);
  }
  function le(e) {
    var t;
    if (((t = e.derived) == null ? void 0 : t.kind) === "template-container") return { spec: Ue, fallback: false };
    const n = Pt[e.name.local];
    return n !== void 0 ? { spec: e.name.local === "TextField" ? jn(e, n) : e.name.local === "Toggle" || e.name.local === "RadioButton" ? zn(e) : e.name.local === "Slider" || e.name.local === "SliderInt" ? Dn(e) : e.name.local === "ScrollView" ? Ln(e, n) : n, fallback: false } : Rn(e) ? { spec: Ue, fallback: false } : { spec: Ue, fallback: true };
  }
  function Rn(e) {
    return e.name.local === Nn;
  }
  function Fn(e) {
    const n = le(e).spec.classes;
    return e.attributes.some((t) => t.name === "enabled" && me(t.value) === false) ? [...n, "unity-disabled"] : n;
  }
  function Bt() {
    return Object.keys(Pt);
  }
  function Ln(e, n) {
    var r;
    const t = (r = e.attributes.find((o) => o.name === "mode")) == null ? void 0 : r.value, i = t === "Horizontal" ? "horizontal" : t === "VerticalAndHorizontal" ? "vertical-horizontal" : "vertical";
    return {
      ...n,
      classes: [...n.classes, "unity-scroll-view--scroll", `unity-scroll-view--${i}`],
      parts: n.parts.map((o) => {
        const s2 = o.name.replace("unity-", "unity-scroll-view__");
        return { ...o, classes: o.name === "unity-content-and-vertical-scroll-container" ? [s2] : [s2, `${s2}--${i}`] };
      })
    };
  }
  function jn(e, n) {
    var s2;
    const t = (a) => {
      var d;
      return ((d = e.attributes.find((g) => g.name === a)) == null ? void 0 : d.value) ?? "";
    }, i = t("label") !== "", r = me(t("multiline")) === true, o = (((s2 = e.attributes.find((a) => a.name === "value")) == null ? void 0 : s2.value) ?? t("text")) === "" && t("placeholder-text") !== "";
    return {
      ...n,
      classes: i ? n.classes : [...n.classes, "unity-base-field--no-label"],
      parts: [
        ...i ? [{
          name: "unity-text-field__label",
          kind: "leading-text",
          textAttribute: "label",
          typeName: "Label",
          unnamed: true,
          classes: [
            "unity-text-element",
            "unity-label",
            "unity-base-field__label",
            "unity-base-text-field__label",
            "unity-text-field__label"
          ],
          style: {}
        }] : [],
        {
          name: "unity-text-input",
          typeName: "TextInput",
          classes: [
            "unity-base-text-field__input",
            "unity-base-field__input",
            "unity-text-field__input",
            r ? "unity-base-text-field__input--multiline" : "unity-base-text-field__input--single-line",
            ...o ? ["unity-base-text-field__input--placeholder"] : []
          ],
          style: {}
        },
        ...r ? [{
          name: "unity-base-text-field__multiline-container",
          unnamed: true,
          classes: ["unity-base-text-field__multiline-container"],
          style: {}
        }] : [],
        {
          name: "unity-text-element--inner-input-field-component",
          kind: "text",
          textAttribute: "value",
          typeName: "TextElement",
          unnamed: true,
          classes: [
            "unity-text-element",
            "unity-text-element__selectable",
            "unity-text-element--inner-input-field-component"
          ],
          style: {}
        }
      ]
    };
  }
  function Wt(e, n) {
    var o, s2, a, d;
    if (n.textValue !== void 0) return n.textValue;
    if (n.kind === void 0) return;
    const t = (g) => {
      var p;
      return re(((p = e.attributes.find((c) => c.name === g)) == null ? void 0 : p.value) ?? "");
    }, i = n.textAttribute === "value" ? re(((o = e.attributes.find((g) => g.name === "value")) == null ? void 0 : o.value) ?? ((s2 = e.attributes.find((g) => g.name === "text")) == null ? void 0 : s2.value) ?? "") : t(n.textAttribute ?? "text");
    if (n.textAttribute !== "value") return i;
    if (i === "") return t("placeholder-text");
    const r = re(((a = e.attributes.find((g) => g.name === "mask-character")) == null ? void 0 : a.value) ?? ((d = e.attributes.find((g) => g.name === "maskCharacter")) == null ? void 0 : d.value) ?? "") || "*";
    return me(t("password")) === true ? r.charAt(0).repeat(i.length) : i;
  }
  function Qe(e, n) {
    const t = e[n];
    if (t.parent !== void 0) return t.parent;
    if (t.kind === "leading-text") return null;
    for (let i = n - 1; i >= 0; i--) if (e[i].kind !== "leading-text") return i;
    return null;
  }
  function Dn(e) {
    const n = (a) => {
      var d;
      return re(((d = e.attributes.find((g) => g.name === a)) == null ? void 0 : d.value) ?? "");
    }, t = e.name.local === "SliderInt" ? "unity-slider-int" : "unity-slider", i = n("label") !== "", r = [];
    i && r.push({
      name: `${t}__label`,
      parent: null,
      kind: "leading-text",
      textAttribute: "label",
      typeName: "Label",
      unnamed: true,
      classes: [
        "unity-text-element",
        "unity-label",
        "unity-base-field__label",
        "unity-base-slider__label",
        "unity-base-field__label--with-dragger",
        `${t}__label`
      ],
      style: {}
    });
    const o = r.length;
    r.push({
      name: `${t}__input`,
      parent: null,
      unnamed: true,
      classes: ["unity-base-field__input", "unity-base-slider__input", `${t}__input`],
      style: {}
    });
    const s2 = r.length;
    r.push({ name: "unity-drag-container", parent: o, classes: ["unity-base-slider__drag-container"], style: {} });
    for (const a of ["tracker", "dragger-border", "dragger"]) r.push({
      name: `unity-${a}`,
      parent: s2,
      classes: [`unity-base-slider__${a}`],
      style: {}
    });
    if (me(n("show-input-field")) === true) {
      const a = r.length;
      r.push({
        name: "unity-text-field",
        parent: o,
        typeName: "TextField",
        classes: ["unity-base-field", "unity-base-field--no-label", "unity-base-text-field", "unity-text-field", "unity-base-slider__text-field"],
        style: {}
      });
      const d = r.length;
      r.push({
        name: "unity-text-input",
        parent: a,
        typeName: "TextInput",
        classes: ["unity-base-text-field__input", "unity-base-field__input", "unity-text-field__input", "unity-base-text-field__input--single-line"],
        style: {}
      });
      const { value: g } = Te(e);
      r.push({
        name: "unity-text-element--inner-input-field-component",
        parent: d,
        kind: "text",
        textValue: String(g),
        typeName: "TextElement",
        unnamed: true,
        classes: ["unity-text-element", "unity-text-element__selectable", "unity-text-element--inner-input-field-component"],
        style: {}
      });
    }
    return { hasText: false, fileChildrenHost: "owner", classes: [
      "unity-base-field",
      ...i ? [] : ["unity-base-field--no-label"],
      "unity-base-slider",
      t,
      Ut(n("direction")) ? "unity-base-slider--vertical" : "unity-base-slider--horizontal"
    ], parts: r };
  }
  function zn(e) {
    const n = (a) => {
      var d;
      return re(((d = e.attributes.find((g) => g.name === a)) == null ? void 0 : d.value) ?? "");
    }, t = e.name.local === "Toggle" ? "unity-toggle" : "unity-radio-button", i = n("label") !== "", r = [];
    i && r.push({
      name: `${t}__label`,
      parent: null,
      kind: "leading-text",
      textAttribute: "label",
      typeName: "Label",
      unnamed: true,
      classes: ["unity-text-element", "unity-label", "unity-base-field__label", `${t}__label`],
      style: {}
    });
    const o = r.length;
    r.push({
      name: `${t}__input`,
      parent: null,
      unnamed: true,
      classes: ["unity-base-field__input", `${t}__input`],
      style: {}
    });
    let s2 = o;
    return e.name.local === "RadioButton" && (s2 = r.length, r.push({
      name: `${t}__checkmark-background`,
      parent: o,
      unnamed: true,
      classes: [`${t}__checkmark-background`],
      style: {}
    })), r.push({ name: "unity-checkmark", parent: s2, classes: [`${t}__checkmark`], style: {} }), n("text") !== "" && r.push({
      name: `${t}__text`,
      parent: o,
      kind: "text",
      textAttribute: "text",
      typeName: "Label",
      unnamed: true,
      classes: ["unity-text-element", "unity-label", `${t}__text`],
      style: {}
    }), { hasText: false, classes: ["unity-base-field", ...i ? [] : ["unity-base-field--no-label"], t], parts: r };
  }
  function mt(e) {
    return e !== void 0 && /[A-Za-z0-9_.:-]/.test(e);
  }
  function gt(e) {
    return e !== void 0 && /[A-Za-z_]/.test(e);
  }
  function Un(e) {
    return e === " " || e === "	" || e === `
` || e === "\r";
  }
  function Ht(e) {
    const n = [];
    let t = 0, i = 0;
    const r = () => i++;
    function o(c, h, b2) {
      n.push({
        kind: "malformed",
        message: c,
        at: { in: "uxml", span: { start: h, end: b2 } }
      });
    }
    function s2() {
      for (; Un(e[t]); ) t++;
    }
    function a() {
      for (; ; ) {
        const c = e.indexOf("<", t);
        if (c < 0) {
          t = e.length;
          return;
        }
        const h = e[c + 1];
        if (h === "!") {
          if (e.startsWith("<!--", c)) {
            const b2 = e.indexOf("-->", c + 4);
            t = b2 < 0 ? e.length : b2 + 3;
          } else if (e.startsWith("<![CDATA[", c)) {
            const b2 = e.indexOf("]]>", c + 9);
            t = b2 < 0 ? e.length : b2 + 3;
          } else {
            const b2 = e.indexOf(">", c);
            t = b2 < 0 ? e.length : b2 + 1;
          }
          continue;
        }
        if (h === "?") {
          const b2 = e.indexOf("?>", c + 2);
          t = b2 < 0 ? e.length : b2 + 2;
          continue;
        }
        t = c;
        return;
      }
    }
    function d() {
      const c = t;
      for (; mt(e[t]); ) t++;
      const h = e.slice(c, t), b2 = h.indexOf(":");
      return b2 < 0 ? { prefix: null, local: h } : { prefix: h.slice(0, b2), local: h.slice(b2 + 1) };
    }
    function g() {
      const c = t;
      for (; mt(e[t]); ) t++;
      if (t === c) return null;
      const h = e.slice(c, t), b2 = t;
      if (s2(), e[t] !== "=")
        return t = b2, o(`attribute "${h}" has no value`, c, b2), { name: h, value: "", span: { start: c, end: b2 } };
      t++, s2();
      const x = e[t];
      if (x !== '"' && x !== "'")
        return o(`attribute "${h}" has an unquoted value`, c, t), { name: h, value: "", span: { start: c, end: t } };
      t++;
      const _ = t, $2 = e.indexOf(x, t);
      return $2 < 0 ? (o(`attribute "${h}" has an unterminated value`, c, e.length), t = e.length, { name: h, value: e.slice(_), span: { start: c, end: t } }) : (t = $2 + 1, { name: h, value: e.slice(_, $2), span: { start: c, end: t } });
    }
    function p() {
      const c = t;
      t++;
      const h = d(), b2 = [];
      let x = false;
      for (; ; ) {
        s2();
        const f = e[t];
        if (f === void 0) {
          o("unterminated open tag", c, e.length);
          break;
        }
        if (f === ">") {
          t++;
          break;
        }
        if (f === "/" && e[t + 1] === ">") {
          t += 2, x = true;
          break;
        }
        const u = g();
        if (u === null) {
          t++;
          continue;
        }
        b2.push(u);
      }
      const _ = { start: c, end: t };
      if (x)
        return {
          id: r(),
          name: h,
          attributes: b2,
          children: [],
          spans: { openTag: _, inner: { start: t, end: t }, closeTag: null },
          tagDirty: false,
          childrenDirty: false
        };
      const $2 = t, T2 = [];
      for (; ; ) {
        if (a(), t >= e.length) {
          o(`unterminated element <${Gt(h)}>`, c, e.length);
          break;
        }
        const f = e[t + 1];
        if (f === "/") break;
        if (!gt(f)) {
          t++;
          continue;
        }
        T2.push(p());
      }
      const l = t;
      let m = null;
      if (e.startsWith("</", t)) {
        const f = e.indexOf(">", t), u = f < 0 ? e.length : f + 1;
        f < 0 && o("unterminated end tag", t, u), m = { start: t, end: u }, t = u;
      }
      return {
        id: r(),
        name: h,
        attributes: b2,
        children: T2,
        spans: { openTag: _, inner: { start: $2, end: l }, closeTag: m },
        tagDirty: false,
        childrenDirty: false
      };
    }
    return a(), t < e.length && gt(e[t + 1]) ? { root: p(), warnings: n } : (o("no root element", 0, 0), {
      root: {
        id: r(),
        name: { prefix: null, local: "" },
        attributes: [],
        children: [],
        spans: { openTag: { start: 0, end: 0 }, inner: { start: 0, end: 0 }, closeTag: null },
        tagDirty: false,
        childrenDirty: false
      },
      warnings: n
    });
  }
  function Gt(e) {
    return e.prefix === null ? e.local : `${e.prefix}:${e.local}`;
  }
  var Vt;
  function Pn(e) {
    Vt = e;
  }
  var qt = /* @__PURE__ */ new WeakMap();
  function Bn(e, n) {
    qt.set(e, n);
  }
  function hr(e) {
    return Ht(e).root.children.filter((t) => t.name.local === "Template").flatMap((t) => {
      const i = et(t, "src");
      return i === void 0 || i.length === 0 ? [] : [re(i)];
    });
  }
  var bt = 32;
  function et(e, n) {
    var t;
    return (t = e.attributes.find((i) => i.name === n)) == null ? void 0 : t.value;
  }
  function se(e, n) {
    const t = et(e, n);
    return t === void 0 ? void 0 : re(t);
  }
  function Kt(e) {
    const n = /* @__PURE__ */ new Map();
    for (const t of e.root.children) {
      if (t.name.local !== "Template") continue;
      const i = se(t, "name"), r = se(t, "src");
      i === void 0 || i.length === 0 || r === void 0 || r.length === 0 || n.set(i, { name: i, src: r, node: t });
    }
    return n;
  }
  function Yt(e) {
    const n = /* @__PURE__ */ new Set();
    for (const t of e.root.children) {
      if (t.name.local !== "Template") continue;
      const i = se(t, "name"), r = se(t, "src");
      i === void 0 || i.length === 0 || r !== void 0 && r.length > 0 || se(t, "path") !== void 0 && n.add(i);
    }
    return n;
  }
  function Wn(e, n) {
    return JSON.stringify([e, n]);
  }
  function Hn(e) {
    return /(?:^|\/)Packages\//i.test(e) || /PackageCache/i.test(e);
  }
  function he(e, n, t, i, r, o = {}) {
    e.push({
      kind: n,
      message: t,
      ...i === void 0 ? {} : { node: i.id },
      ...r === void 0 ? {} : { sourceDocument: r },
      ...o
    });
  }
  function Me(e, n = 0, t = void 0) {
    return {
      ...e,
      span: {
        start: e.span.start + n,
        end: e.span.end + n
      },
      ...t === void 0 ? {} : { sourceDocument: t }
    };
  }
  function Jt(e) {
    return { prefix: e.prefix, local: e.local };
  }
  function Gn(e) {
    return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }
  function Ge() {
    return { start: 0, end: 0 };
  }
  function Pe(e, n) {
    return { start: e.start + n, end: e.end + n };
  }
  function yt(e, n, t, i, r) {
    return {
      id: e,
      name: n,
      attributes: t,
      children: i,
      spans: { openTag: Ge(), inner: Ge(), closeTag: null },
      tagDirty: false,
      childrenDirty: false,
      ...r === void 0 ? {} : { derived: { kind: "template-container", instance: r } }
    };
  }
  function Vn(e, n, t) {
    const i = e.items.map((r) => r.kind !== "import" || r.resolvedSheet === void 0 ? r.kind === "rule" ? {
      ...r,
      rule: {
        ...r.rule,
        selectors: r.rule.selectors.map((o) => ({
          ...o,
          parts: o.parts.map((s2) => ({ ...s2, simple: [...s2.simple] }))
        })),
        declarations: r.rule.declarations.map((o) => ({ ...o }))
      }
    } : { ...r } : { ...r, resolvedSheet: r.resolvedSheet + n });
    return { ...e, items: i, sourceDocumentFrom: t };
  }
  function qn(e, n) {
    const t = n.sheetOffsets.get(e.document);
    if (t !== void 0) return t;
    const i = n.sheets.length, r = e.document.sheets.map((s2, a) => i + a), o = e.document.sheets.map(() => e.url);
    return e.document.sheets.forEach((s2, a) => {
      for (const d of s2.items)
        d.kind === "import" && d.resolvedSheet !== void 0 && (o[d.resolvedSheet] = s2.origin ?? e.url);
    }), n.sheetOffsets.set(e.document, r), e.document.sheets.forEach(
      (s2, a) => n.sheets.push(Vn(s2, i, o[a]))
    ), r;
  }
  function Xt(e, n) {
    const t = n.sourceOffsets.get(e);
    if (t !== void 0) return t;
    const i = n.sourceLength + 1;
    return n.sourceOffsets.set(e, i), n.sources.push(`
${e.source}`), n.sourceLength += e.source.length + 1, i;
  }
  function Kn(e, n, t, i, r) {
    for (const o of e.document.styleRoots ?? []) {
      const s2 = n[o.sheet];
      if (s2 === void 0) continue;
      const a = t.nodes.get(o.scope) ?? i.id;
      r.styleRoots.push({ sheet: s2, scope: a });
    }
  }
  function Yn(e, n) {
    const t = { slots: /* @__PURE__ */ new Map(), content: null }, i = (r) => {
      for (const o of r.children) {
        const s2 = se(o, "slot-name");
        s2 !== void 0 && s2.length > 0 && !t.slots.has(s2) && t.slots.set(s2, o), t.content === null && et(o, "content-container") !== void 0 && (t.content = o), n.instanceContainers.has(o) || i(o);
      }
    };
    return i(e), t;
  }
  function Jn(e, n) {
    let t = e;
    for (let i = n.contentTargets.get(t); i !== void 0; i = n.contentTargets.get(t))
      t = i;
    return t;
  }
  function tt(e, n) {
    if (!fe(e)) {
      const t = se(e, "name");
      t !== void 0 && t.length > 0 && n.set(t, (n.get(t) ?? 0) + 1);
    }
    for (const t of e.children) tt(t, n);
  }
  function Zt(e, n, t) {
    se(e, "name") === n && t.push(e);
    for (const i of e.children) Zt(i, n, t);
  }
  function Xn(e, n, t, i, r) {
    if (n.length === 0) return;
    const o = /* @__PURE__ */ new Map();
    tt(e, o);
    for (const s2 of n) {
      const a = se(s2, "element-name"), d = se(s2, "style");
      if (d !== void 0 && he(
        r.warnings,
        "override-style-ignored",
        `AttributeOverrides style for element-name "${a ?? "(missing)"}" was ignored with value "${d}"`,
        s2,
        i ?? void 0,
        {
          reason: "matches-unity",
          ...a === void 0 ? {} : { subject: { kind: "name", name: a } }
        }
      ), a === void 0 || a.length === 0) continue;
      const g = [];
      if (Zt(e, a, g), g.length === 0) {
        const p = [...o.keys()];
        he(
          r.warnings,
          "override-target-missing",
          `AttributeOverrides target "${a}" matched no element; available names: ${p.length === 0 ? "(none)" : p.join(", ")}`,
          s2,
          i ?? void 0,
          { reason: "invalid-value", subject: { kind: "name", name: a } }
        );
        continue;
      }
      for (const p of g)
        for (const c of s2.attributes) {
          if (c.name === "element-name" || c.name === "style") continue;
          const h = p.attributes.find((b2) => b2.name === c.name);
          h === void 0 ? p.attributes.push(Me(c, t, i)) : (h.value = c.value, h.sourceDocument = i);
        }
    }
  }
  function Qt(e) {
    return e.name.local === "Template" || e.name.local === "Instance" ? true : e.children.some(Qt);
  }
  function Zn(e, n) {
    let t = 0;
    const i = (r) => {
      t = Math.max(t, Number(r.id) + 1);
      for (const o of r.children) i(o);
    };
    return i(e.root), {
      resolver: n,
      warnings: [],
      cache: /* @__PURE__ */ new Map(),
      sheetOffsets: /* @__PURE__ */ new WeakMap(),
      reportedWarnings: /* @__PURE__ */ new WeakSet(),
      sourceOffsets: new WeakMap([[e, 0]]),
      sources: [e.source],
      sourceLength: e.source.length,
      sheets: [...e.sheets],
      styleRoots: [...e.styleRoots ?? []],
      nextId: () => t++,
      stack: [],
      instanceContainers: /* @__PURE__ */ new WeakSet(),
      contentTargets: /* @__PURE__ */ new WeakMap()
    };
  }
  function Qn(e, n, t) {
    var d;
    const i = Wn(e.src, n);
    if (t.cache.has(i)) return t.cache.get(i) ?? null;
    const r = ((d = t.resolver) == null ? void 0 : d.call(t, e.src, n)) ?? null;
    if (r === null)
      return t.cache.set(i, null), he(
        t.warnings,
        "template-src-unresolved",
        `Template "${e.name}" src "${e.src}" could not be resolved from ${n === null ? "the entry UXML" : `"${n}"`}; attempted resolveImport("${e.src}", ${n === null ? "null" : `"${n}"`}); internal filesystem search paths: none`,
        e.node,
        n ?? void 0,
        { subject: { kind: "import", url: e.src, from: n } }
      ), Hn(e.src) && he(
        t.warnings,
        "package-path-not-searched",
        `Template src "${e.src}" was unresolved; the resolver returned no source and the core does not independently search Unity Packages/Library/PackageCache paths`,
        e.node,
        n ?? void 0,
        { reason: "not-rendered", subject: { kind: "import", url: e.src, from: n } }
      ), null;
    const o = Vt;
    if (o === void 0)
      throw new Error("template parser is not registered; import parse from src/index before expansion");
    const s2 = o(
      r,
      t.resolver === void 0 ? void 0 : (g, p) => t.resolver(g, p ?? e.src)
    ), a = {
      url: e.src,
      from: n,
      document: s2,
      declarations: Kt(s2),
      pathOnly: Yt(s2)
    };
    return t.cache.set(i, a), a;
  }
  function ei(e, n, t) {
    var i, r, o, s2;
    if (!t.reportedWarnings.has(e.document)) {
      t.reportedWarnings.add(e.document);
      for (const a of e.document.warnings)
        ((i = a.at) == null ? void 0 : i.in) === "uss" ? t.warnings.push({
          ...a,
          at: {
            ...a.at,
            sheet: n[a.at.sheet] ?? a.at.sheet,
            url: ((r = e.document.sheets[a.at.sheet]) == null ? void 0 : r.origin) ?? null,
            from: ((o = t.sheets[n[a.at.sheet] ?? a.at.sheet]) == null ? void 0 : o.sourceDocumentFrom) ?? null
          },
          sourceDocument: ((s2 = e.document.sheets[a.at.sheet]) == null ? void 0 : s2.origin) ?? e.url
        }) : t.warnings.push({ ...a, sourceDocument: e.url });
    }
  }
  function Le(e, n, t, i, r, o) {
    const s2 = r ? e.id : n.nextId(), a = i === null ? 0 : n.sourceOffsets.get(i.document) ?? 0, d = a === 0 || i === null ? void 0 : i.url, g = {
      id: s2,
      name: Jt(e.name),
      attributes: e.attributes.map((p) => Me(p, a, d)),
      children: [],
      spans: {
        openTag: Pe(e.spans.openTag, a),
        inner: Pe(e.spans.inner, a),
        closeTag: e.spans.closeTag === null ? null : Pe(e.spans.closeTag, a)
      },
      tagDirty: e.tagDirty,
      childrenDirty: e.childrenDirty,
      ...a === 0 || i === null ? {} : {
        sourceDocument: i.url,
        sourceDocumentFrom: i.from,
        sourceNode: e.id
      }
    };
    t.nodes.set(e.id, g.id);
    for (const p of e.children)
      if (!(p.name.local === "Template" || p.name.local === "Style")) {
        if (p.name.local === "Instance") {
          const c = je(p, n, i, t, o + 1);
          c !== null && g.children.push(c);
          continue;
        }
        p.name.local !== "AttributeOverrides" && se(p, "slot") === void 0 && g.children.push(Le(p, n, t, i, r, o));
      }
    return g;
  }
  function ti(e, n, t, i) {
    const r = Xt(e.document, t);
    n.attributes = n.attributes.filter((s2) => s2.name !== "xmlns" && !s2.name.startsWith("xmlns:"));
    for (const s2 of e.document.root.attributes)
      (s2.name === "xmlns" || s2.name.startsWith("xmlns:")) && n.attributes.unshift(Me(s2, r, e.url));
    const o = { nodes: /* @__PURE__ */ new Map([[e.document.root.id, n.id]]) };
    for (const s2 of e.document.root.children)
      if (!(s2.name.local === "Template" || s2.name.local === "Style")) {
        if (s2.name.local === "Instance") {
          const a = je(s2, t, e, o, i + 1);
          a !== null && n.children.push(a);
          continue;
        }
        s2.name.local !== "AttributeOverrides" && se(s2, "slot") === void 0 && n.children.push(Le(s2, t, o, e, false, i));
      }
    return o;
  }
  function je(e, n, t, i, r) {
    const o = yt(
      n.nextId(),
      { prefix: e.name.prefix, local: "TemplateContainer" },
      e.attributes.filter((u) => u.name !== "template").map(
        (u) => Me(
          u,
          t === null ? 0 : n.sourceOffsets.get(t.document) ?? 0,
          t === null || t.url.length === 0 ? null : t.url
        )
      ),
      [],
      e.id
    );
    n.instanceContainers.add(o), t !== null && (o.sourceDocument = t.url.length > 0 ? t.url : null, o.sourceDocumentFrom = t.from), i.nodes.set(e.id, o.id);
    const s2 = se(e, "template"), a = t === null || t.url.length === 0 ? void 0 : t.url, d = t == null ? void 0 : t.declarations.get(s2 ?? "");
    if (d === void 0) {
      const u = s2 !== void 0 && (t == null ? void 0 : t.pathOnly.has(s2)) === true;
      return he(
        n.warnings,
        "template-not-declared",
        u ? `Instance template "${s2}" is declared with path=, which Unity does not read; Unity shows "Unknown Template: '${s2}'"` : `Instance${s2 === void 0 ? "" : ` template "${s2}"`} has no matching Template declaration`,
        e,
        a,
        {
          reason: "invalid-value",
          ...s2 === void 0 ? {} : { subject: { kind: "name", name: s2 } }
        }
      ), u ? (o.children.push(
        yt(
          n.nextId(),
          { prefix: e.name.prefix, local: "Label" },
          [{ name: "text", value: Gn(`Unknown Template: '${s2}'`), span: Ge() }],
          [],
          void 0
        )
      ), o) : (i.nodes.delete(e.id), null);
    }
    const g = t === null || t.url.length === 0 ? null : t.url, p = {
      key: JSON.stringify([d.name, d.src, g]),
      label: `${d.name}@${d.src}`
    }, c = n.stack.findIndex((u) => u.key === p.key);
    if (c >= 0) {
      const u = [...n.stack.slice(c), p].map((y2) => y2.label).join(" -> ");
      return he(
        n.warnings,
        "template-cycle",
        `Template cycle detected: ${u}`,
        e,
        a,
        { reason: "invalid-value" }
      ), o;
    }
    if (r >= bt)
      return he(
        n.warnings,
        "template-depth-exceeded",
        `Template expansion exceeded the depth limit ${bt}: ${[
          ...n.stack,
          p
        ].map((u) => u.label).join(" -> ")}`,
        e,
        a,
        { reason: "not-rendered" }
      ), o;
    const h = Qn(d, g, n);
    if (h === null)
      return o;
    Xt(h.document, n), n.stack.push(p);
    const b2 = ti(h, o, n, r);
    n.stack.pop();
    const x = qn(h, n);
    ei(h, x, n), Kn(h, x, b2, o, n);
    const _ = e.children.filter((u) => u.name.local === "AttributeOverrides");
    Xn(
      o,
      _,
      t === null ? 0 : n.sourceOffsets.get(t.document) ?? 0,
      t === null || t.url.length === 0 ? null : t.url,
      n
    );
    const $2 = Yn(o, n), T2 = $2.content ?? o;
    $2.content !== null && n.contentTargets.set(o, $2.content);
    const l = t === null ? void 0 : ni(t.document.root, e), m = [];
    for (const u of e.children) {
      if (u.name.local === "AttributeOverrides" || u.name.local === "Style") continue;
      const y2 = u.name.local === "Instance" ? je(u, n, t, i, r + 1) : Le(u, n, i, t, false, r);
      y2 !== null && (l !== void 0 && (y2.namespaceScope = l), m.push({ source: u, node: y2 }));
    }
    const f = m.some(({ node: u }) => en(u)) ? /* @__PURE__ */ new Map() : $2.slots;
    for (const { source: u, node: y2 } of m) {
      const k2 = se(u, "slot");
      let w = T2;
      if (k2 !== void 0) {
        const I2 = f.get(k2);
        I2 !== void 0 ? w = I2 : he(
          n.warnings,
          "template-slot-unsupported",
          `Slot '${k2}' was not found. Existing slots: ${[...f.keys()].join(", ")}`,
          u,
          a,
          { reason: "invalid-value" }
        );
      }
      Jn(w, n).children.push(y2);
    }
    return o;
  }
  function en(e) {
    var n;
    return ((n = e.derived) == null ? void 0 : n.kind) === "template-container" || e.children.some(en);
  }
  function ni(e, n) {
    const t = (r, o) => {
      let s2 = o;
      for (const a of r.attributes)
        (a.name === "xmlns" || a.name.startsWith("xmlns:")) && (s2 === o && (s2 = { ...o }), s2[a.name.slice(6)] = re(a.value));
      return s2;
    }, i = (r, o) => {
      const s2 = t(r, o);
      if (r === n) return s2;
      for (const a of r.children) {
        const d = i(a, s2);
        if (d !== void 0) return d;
      }
    };
    return i(e, {});
  }
  function ii(e) {
    if (!Qt(e.root)) return { document: e, warnings: [] };
    const n = Zn(e, qt.get(e)), t = n.styleRoots.length, i = {
      url: "",
      from: null,
      document: e,
      declarations: Kt(e),
      pathOnly: Yt(e)
    }, r = { nodes: /* @__PURE__ */ new Map([[e.root.id, e.root.id]]) }, o = {
      id: e.root.id,
      name: Jt(e.root.name),
      attributes: e.root.attributes.map((a) => Me(a)),
      children: [],
      spans: {
        openTag: { ...e.root.spans.openTag },
        inner: { ...e.root.spans.inner },
        closeTag: e.root.spans.closeTag === null ? null : { ...e.root.spans.closeTag }
      },
      tagDirty: e.root.tagDirty,
      childrenDirty: e.root.childrenDirty
    };
    for (const a of e.root.children)
      if (!(a.name.local === "Template" || a.name.local === "Style")) {
        if (a.name.local === "Instance") {
          const d = je(a, n, i, r, 0);
          d !== null && o.children.push(d);
          continue;
        }
        a.name.local !== "AttributeOverrides" && se(a, "slot") === void 0 && o.children.push(Le(a, n, r, i, true, 0));
      }
    for (let a = 0; a < t; a++) {
      const d = n.styleRoots[a], g = r.nodes.get(d.scope);
      g !== void 0 && (n.styleRoots[a] = { ...d, scope: g });
    }
    const s2 = /* @__PURE__ */ new Map();
    tt(o, s2);
    for (const [a, d] of s2)
      d > 1 && he(
        n.warnings,
        "duplicate-name-in-tree",
        `name "${a}" occurs ${d} times after template expansion`,
        void 0,
        void 0,
        { reason: "matches-unity", subject: { kind: "name", name: a } }
      );
    return {
      document: {
        ...e,
        root: o,
        source: n.sources.join(""),
        sheets: n.sheets,
        styleRoots: n.styleRoots
      },
      warnings: n.warnings
    };
  }
  var Ve = {
    "align-content": "flex-start",
    "align-items": "stretch",
    "align-self": "auto",
    "aspect-ratio": "auto",
    "flex-basis": "auto",
    "flex-direction": "column",
    "flex-grow": "0",
    "flex-shrink": "1",
    "flex-wrap": "nowrap",
    "justify-content": "flex-start",
    display: "flex",
    position: "relative",
    overflow: "visible",
    bottom: "auto",
    left: "auto",
    right: "auto",
    top: "auto",
    height: "auto",
    width: "auto",
    "max-height": "none",
    "max-width": "none",
    "min-height": "auto",
    "min-width": "auto",
    "border-bottom-width": "0",
    "border-left-width": "0",
    "border-right-width": "0",
    "border-top-width": "0",
    "margin-bottom": "0",
    "margin-left": "0",
    "margin-right": "0",
    "margin-top": "0",
    "padding-bottom": "0",
    "padding-left": "0",
    "padding-right": "0",
    "padding-top": "0",
    "font-size": "12px"
  };
  var ri = ["em", "rem", "vh", "vw", "vmin", "vmax", "pt", "cm", "in"];
  function de(e) {
    const n = e.trim();
    if (n === "") return { length: null, problem: "empty value", reason: "invalid-value" };
    if (n === "auto") return { length: { kind: "auto" } };
    if (n === "none") return { length: { kind: "none" } };
    if (n === "initial") return { length: { kind: "auto" } };
    if (n.startsWith("calc("))
      return { length: null, problem: "calc() is not evaluated", reason: "not-uss" };
    const t = /^(-?(?:\d+\.?\d*|\.\d+))([a-z%]*)$/i.exec(n);
    if (t === null)
      return { length: null, problem: `cannot read "${n}" as a length`, reason: "invalid-value" };
    const i = Number(t[1]), r = t[2].toLowerCase();
    return r === "" || r === "px" ? { length: { kind: "px", value: i } } : r === "%" ? { length: { kind: "percent", value: i } } : ri.includes(r) ? { length: null, problem: `unit "${r}" not recognised`, code: "unsupported-unit", reason: "not-uss" } : { length: null, problem: `unknown unit "${r}"`, reason: "invalid-value" };
  }
  function Be(e) {
    const n = e.trim();
    return /^-?(\d+\.?\d*|\.\d+)$/.test(n) ? Number(n) : null;
  }
  function qe(e, n) {
    if (e === void 0) return 12;
    if (e.origin.kind === "inherited") return n;
    const { length: t } = de(e.value);
    return (t == null ? void 0 : t.kind) === "px" ? t.value : (t == null ? void 0 : t.kind) === "percent" ? n * t.value / 100 : 12;
  }
  var _e = {
    pointSize: 90,
    ascentLine: 87.1875,
    descentLine: -21.73295,
    lineHeight: 108.9205
  };
  var nt = Object.freeze({
    pointSize: 90,
    ascentLine: 81.47461,
    descentLine: -19.0722656,
    lineHeight: 103.491211
  });
  var tn = Object.freeze({
    pointSize: 90,
    ascentLine: 97.9541,
    descentLine: -21.75293,
    lineHeight: 119.707031
  });
  function nn(e) {
    return /[\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303f]/u.test(e) ? tn : nt;
  }
  function it(e) {
    return e.lineHeight ?? e.ascentLine - e.descentLine;
  }
  function rn(e, n, t, i = 0, r = 0, o = "advanced") {
    const s2 = o === "standard", a = n * (t.ascentLine - t.descentLine) / t.pointSize + (e - 1) * n * it(t) / t.pointSize + i * r * n / 100;
    return s2 ? Math.floor(a) + 1 : Math.ceil(a);
  }
  function Re(e, n) {
    return e === void 0 && (n === nt || n === tn) ? "Arial, sans-serif" : e === void 0 ? "sans-serif" : `${JSON.stringify(e)}, sans-serif`;
  }
  function Ke(e, n, t = "normal", i) {
    var d, g;
    if (e === void 0) return _e;
    const r = i ?? ((g = (d = e.createElement("canvas")).getContext) == null ? void 0 : g.call(d, "2d"));
    if (r == null) return _e;
    const o = t.includes("bold") ? "bold" : "normal", s2 = t.includes("italic") ? "italic" : "normal";
    r.font = `${s2} ${o} 90px ${Re(n)}`;
    const a = r.measureText("Mg");
    return !Number.isFinite(a.fontBoundingBoxAscent) || !Number.isFinite(a.fontBoundingBoxDescent) ? _e : { pointSize: 90, ascentLine: a.fontBoundingBoxAscent, descentLine: -a.fontBoundingBoxDescent };
  }
  var ke = /((?![\uFFA0-\uFFDC])[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303F\u30FC\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF\u{20000}-\u{3FFFF}])/u;
  function oi(e) {
    var t;
    let n = null;
    if (e !== void 0) {
      const i = e.createElement("canvas");
      n = ((t = i.getContext) == null ? void 0 : t.call(i, "2d")) ?? null;
    }
    return (i, r, o) => {
      n !== null && (n.fontKerning = r.textGenerator === "standard" ? "none" : "normal");
      const s2 = r.fontStyle.includes("bold") ? "bold" : "normal", a = r.fontStyle.includes("italic") ? "italic" : "normal", d = (T2) => {
        n !== null && (n.font = `${a} ${s2} ${T2}px ${Re(r.fontFamily, r.faceInfo)}`);
      };
      let g = r.faceInfo;
      if (g === nt && r.textGenerator === "advanced" && /^ +$/.test(i) && r.whiteSpace !== "pre" && r.whiteSpace !== "pre-wrap")
        return { width: 0, height: Math.ceil(r.fontSize * it(g) / g.pointSize) };
      g === void 0 && r.fontFamily !== void 0 && n !== null && (g = Ke(e, r.fontFamily, r.fontStyle, n)), d(r.fontSize);
      const p = (T2) => {
        const l = [...T2].length, m = [...T2].filter((y2) => y2 === " ").length, f = Math.max(0, l - 1 - (r.textGenerator === "standard" ? 0 : m));
        return (n === null ? l * r.fontSize * 0.5 : n.measureText(T2).width) + (f * (r.letterSpacing ?? 0) + m * (r.wordSpacing ?? 0)) * r.fontSize / 100;
      }, c = i.split(`
`).map((T2) => r.whiteSpace === "pre" || r.whiteSpace === "pre-wrap" ? T2 : r.textGenerator === "standard" ? T2.trimEnd() : T2.replace(/ +/g, " ").trim()), h = r.whiteSpace !== "nowrap" && r.whiteSpace !== "pre" && o > 0;
      let b2 = 0, x = 0, _ = false;
      const $2 = (T2, l) => {
        _ = true;
        let m = p(T2);
        if (r.textGenerator === "standard") {
          let f = T2;
          for (const u of l) {
            f += u;
            const y2 = p(f);
            if (y2 > o) break;
            u !== " " && (m = y2);
          }
        }
        x = Math.max(x, m), b2++;
      };
      for (const T2 of c) {
        let l = "";
        if (b2++, !h) {
          x = Math.max(x, p(T2));
          continue;
        }
        const m = r.whiteSpace === "pre-wrap" || r.textGenerator === "standard" && r.whiteSpace === "normal", f = m ? (T2.match(/ +|[^ ]+/g) ?? []).flatMap((k2) => k2[0] === " " ? [k2] : k2.split(ke).filter(Boolean)).map((k2) => ({ value: k2, separator: "" })) : T2.split(/\s+/).filter(Boolean).flatMap((k2) => k2.split(ke).filter(Boolean).map((w, I2) => ({ value: w, separator: I2 === 0 ? " " : "" })));
        let u = 0;
        const y2 = m ? T2 : f.map(({ value: k2, separator: w }, I2) => (I2 === 0 ? "" : w) + k2).join("");
        for (const [k2, { value: w, separator: I2 }] of f.entries()) {
          const C2 = k2 === 0 ? "" : I2, L2 = u + C2.length, W = l === "" ? w : l + C2 + w;
          if ((!m || w[0] !== " ") && l !== "" && p(W) > o) {
            const B = m ? l.trimEnd() : l;
            $2(B, (m ? l.slice(B.length) : C2) + y2.slice(L2)), l = "";
          }
          if (w[0] !== " " && p(w) > o) {
            let B = L2;
            for (const V of w)
              l !== "" && p(l + V) > o && ($2(l, y2.slice(B)), l = ""), l += V, B += V.length;
          } else l = l === "" ? w : l + C2 + w;
          u = L2 + w.length;
        }
        x = Math.max(x, p(l));
      }
      return _ && r.textGenerator === "standard" && (x = Math.min(o, Math.floor(x) + 1)), { width: x, height: rn(
        b2,
        r.fontSize,
        g ?? _e,
        c.length - 1,
        r.paragraphSpacing ?? 0,
        r.textGenerator
      ) };
    };
  }
  var rt = null;
  async function mr() {
    rt ?? (rt = await loadYoga2());
  }
  function gr() {
    return rt !== null;
  }
  var Ee = 0;
  function br() {
    return Ee;
  }
  var We = {
    auto: Align.Auto,
    "flex-start": Align.FlexStart,
    center: Align.Center,
    "flex-end": Align.FlexEnd,
    stretch: Align.Stretch,
    baseline: Align.Baseline,
    "space-between": Align.SpaceBetween,
    "space-around": Align.SpaceAround,
    "space-evenly": Align.SpaceEvenly
  };
  var si = {
    "flex-start": Justify.FlexStart,
    center: Justify.Center,
    "flex-end": Justify.FlexEnd,
    "space-between": Justify.SpaceBetween,
    "space-around": Justify.SpaceAround,
    "space-evenly": Justify.SpaceEvenly
  };
  var ai = {
    column: FlexDirection.Column,
    "column-reverse": FlexDirection.ColumnReverse,
    row: FlexDirection.Row,
    "row-reverse": FlexDirection.RowReverse
  };
  var li = {
    nowrap: Wrap.NoWrap,
    wrap: Wrap.Wrap,
    "wrap-reverse": Wrap.WrapReverse
  };
  var ui = [
    ["left", Edge.Left],
    ["top", Edge.Top],
    ["right", Edge.Right],
    ["bottom", Edge.Bottom]
  ];
  function ci(e, n, t) {
    const i = (s2) => {
      const a = e.getPosition(s2);
      if (a.unit === Unit.Point) return a.value;
      if (a.unit === Unit.Percent)
        return a.value / 100 * (t ? n.getComputedHeight() : n.getComputedWidth());
    }, r = i(t ? Edge.Top : Edge.Left);
    if (r !== void 0) return r;
    const o = i(t ? Edge.Bottom : Edge.Right);
    return o === void 0 ? 0 : -o;
  }
  function xt(e) {
    const n = { dx: 0, dy: 0 }, t = e.getParent();
    if (t === null) return n;
    const i = t.getFlexWrap();
    if (i === Wrap.NoWrap || e.getPositionType() === PositionType.Absolute || e.getDisplay() === Display.None) return n;
    const r = t.getFlexDirection(), o = r === FlexDirection.Row || r === FlexDirection.RowReverse;
    let s2 = e.getAlignSelf() === Align.Auto ? t.getAlignItems() : e.getAlignSelf();
    s2 === Align.Baseline && !o && (s2 = Align.FlexStart);
    const a = e.getComputedMargin(o ? Edge.Top : Edge.Left), d = e.getComputedMargin(o ? Edge.Bottom : Edge.Right);
    let g = 0;
    return s2 === Align.FlexStart ? g = i === Wrap.Wrap ? a : -a : s2 === Align.Center && i === Wrap.Wrap && (g = (a - d) / 2), i === Wrap.Wrap && (s2 === Align.Stretch || s2 === Align.Center || s2 === Align.FlexEnd) && (g += ci(e, t, o)), o ? { dx: 0, dy: g } : { dx: g, dy: 0 };
  }
  function di(e, n, t, i) {
    var J, oe;
    const r = i.theme ?? Fe, o = rt;
    if (o === null)
      throw new Error("loadLayoutEngine() must be awaited before rendering");
    const s2 = [], a = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), g = [], p = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), h = [], b2 = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map();
    (function v(S2) {
      for (const E2 of S2.children)
        x.set(E2, S2), v(E2);
    })(e);
    const _ = /* @__PURE__ */ new Map();
    function $2(v, S2) {
      if (v === void 0) return 12;
      if (S2 === void 0) {
        const O = _.get(v);
        if (O !== void 0) return O;
      }
      const M = (S2 ?? n.get(v.id) ?? /* @__PURE__ */ new Map()).get("font-size"), F2 = qe(M, $2(S2 !== void 0 ? v : x.get(v)));
      return S2 === void 0 && _.set(v, F2), F2;
    }
    let T2 = 0, l = false;
    const m = (v, S2) => {
      var E2;
      return ((E2 = v.get(S2)) == null ? void 0 : E2.value) ?? Ve[S2] ?? "";
    };
    function f(v, S2, E2, M) {
      var F2;
      (M == null ? void 0 : M.origin.kind) !== "inherited" && s2.push({
        kind: "unsupported-property",
        message: v,
        node: S2.id,
        ...E2,
        ...M === void 0 ? {} : ((F2 = i.locate) == null ? void 0 : F2.call(i, M.origin)) ?? {}
      });
    }
    function u(v, S2, E2, M, F2, O) {
      const N2 = v.get(S2), R2 = O && (N2 == null ? void 0 : N2.origin.kind) === "inline";
      f(
        `${S2}: ${M}${R2 ? "; Unity drops every inline style in that UXML file" : ""}`,
        E2,
        {
          ...F2 === void 0 ? {} : { reason: R2 ? "invalid-value" : F2 },
          subject: {
            kind: "property",
            property: S2,
            value: m(v, S2),
            ...R2 ? { unityEffect: { kind: "file-inline-dropped", versions: ["6000.0", "6000.3"] } } : {}
          }
        },
        N2
      );
    }
    function y2(v, S2, E2) {
      const M = m(v, S2);
      if (M === "") return null;
      const { length: F2, problem: O, reason: N2, code: R2 } = de(M);
      return O !== void 0 && u(v, S2, E2, O, N2, R2 === "unsupported-unit"), F2;
    }
    function k2(v) {
      if (v !== null)
        switch (v.kind) {
          case "px":
            return v.value;
          case "percent":
            return `${v.value}%`;
          case "auto":
            return "auto";
          case "none":
            return;
        }
    }
    function w(v) {
      if (v !== null) {
        if (v.kind === "px") return v.value;
        if (v.kind === "percent") return `${v.value}%`;
      }
    }
    function I2(v, S2, E2) {
      v.setBoxSizing(BoxSizing.BorderBox), v.setFlexDirection(ai[m(S2, "flex-direction")] ?? FlexDirection.Column), v.setFlexWrap(li[m(S2, "flex-wrap")] ?? Wrap.NoWrap), v.setJustifyContent(si[m(S2, "justify-content")] ?? Justify.FlexStart), v.setAlignItems(We[m(S2, "align-items")] ?? Align.Stretch), v.setAlignSelf(We[m(S2, "align-self")] ?? Align.Auto), v.setAlignContent(We[m(S2, "align-content")] ?? Align.FlexStart), v.setFlexGrow(Be(m(S2, "flex-grow")) ?? 0), v.setFlexShrink(Be(m(S2, "flex-shrink")) ?? 1), v.setFlexBasis(k2(y2(S2, "flex-basis", E2)));
      const M = m(S2, "position");
      (M === "fixed" || M === "sticky") && f(`position: ${M} treated as relative`, E2, {
        reason: "not-uss",
        subject: { kind: "property", property: "position", value: M }
      }, S2.get("position")), v.setPositionType(
        M === "absolute" ? PositionType.Absolute : PositionType.Relative
      );
      const F2 = m(S2, "display");
      if (F2 === "none") v.setDisplay(Display.None);
      else if (F2 !== "flex" && F2 !== "initial") {
        const R2 = F2 === "grid";
        f(`display: ${F2} laid out as flex`, E2, {
          reason: R2 ? "not-rendered" : "invalid-value",
          subject: {
            kind: "property",
            property: "display",
            value: F2,
            ...R2 && { since: "6000.7", affectsLayout: true }
          }
        }, S2.get("display"));
      }
      const O = m(S2, "overflow");
      O === "hidden" ? v.setOverflow(Overflow.Hidden) : (O === "auto" || O === "scroll") && f(`overflow: ${O} ignored; nothing scrolls`, E2, {
        reason: "not-uss",
        subject: { kind: "property", property: "overflow", value: O }
      }, S2.get("overflow")), v.setWidth(k2(y2(S2, "width", E2))), v.setHeight(k2(y2(S2, "height", E2)));
      const N2 = m(S2, "aspect-ratio").trim();
      if (N2 !== "auto" && N2 !== "initial") {
        const R2 = Be(N2);
        R2 !== null && Number.isFinite(R2) ? v.setAspectRatio(R2) : u(S2, "aspect-ratio", E2, `cannot read "${N2}" as a number`, "invalid-value", true);
      }
      v.setMinWidth(w(y2(S2, "min-width", E2))), v.setMinHeight(w(y2(S2, "min-height", E2))), v.setMaxWidth(w(y2(S2, "max-width", E2))), v.setMaxHeight(w(y2(S2, "max-height", E2))), v.setGap(Gutter.Row, w(y2(S2, "row-gap", E2)) ?? 0), v.setGap(Gutter.Column, w(y2(S2, "column-gap", E2)) ?? 0);
      for (const [R2, D2] of ui) {
        v.setMargin(D2, w(y2(S2, `margin-${R2}`, E2))), v.setPadding(D2, w(y2(S2, `padding-${R2}`, E2)));
        const q = w(y2(S2, `border-${R2}-width`, E2));
        v.setBorder(D2, typeof q == "number" ? q : void 0), v.setPosition(D2, w(y2(S2, R2, E2)));
      }
    }
    function C2(v) {
      var E2;
      const S2 = (E2 = v.attributes.find((M) => M.name === "text")) == null ? void 0 : E2.value;
      return S2 === void 0 ? void 0 : re(S2);
    }
    const L2 = ["text", "label"];
    function W(v) {
      return L2.filter(
        (S2) => v.attributes.some((E2) => E2.name === S2 && E2.value.length > 0)
      );
    }
    let B = false;
    function V(v, S2, E2, M, F2) {
      const O = b2.get(v.id) ?? /* @__PURE__ */ new Set();
      O.has(E2) || (O.add(E2), b2.set(v.id, O), s2.push({
        kind: "unsupported-property",
        reason: M,
        node: v.id,
        message: F2,
        subject: { kind: "property", property: E2, value: m(S2, E2) }
      }));
    }
    function X2(v, S2, E2, M, F2) {
      var K, G;
      const O = m(E2, "-unity-text-generator"), N2 = O === "standard" ? "standard" : "advanced";
      E2.has("-unity-text-generator") && O !== "standard" && O !== "advanced" && V(
        M,
        E2,
        "-unity-text-generator",
        "invalid-value",
        `-unity-text-generator: ${O} is invalid; measured as ${N2}`
      );
      const R2 = S2.length > 0 && S2.trim() === "" && ["Label", "Button", "GroupBox"].includes(M.name.local);
      if (R2 && N2 === "standard") {
        v.setMeasureFunc(() => ({ width: 0, height: 0 }));
        return;
      }
      const D2 = y2(E2, "font-size", M), q = () => F2 === void 0 ? $2(M) : $2(M, E2);
      (D2 == null ? void 0 : D2.kind) === "percent" ? V(
        M,
        E2,
        "font-size",
        "version-dependent",
        `font-size: ${m(E2, "font-size")} \u2014 Unity 6.7 takes a percentage of the parent size (measured as ${q()}px); 6000.0 and 6000.3 read it as ${D2.value}px`
      ) : (D2 == null ? void 0 : D2.kind) === "px" && D2.value <= 0 ? V(
        M,
        E2,
        "font-size",
        "invalid-value",
        `font-size: ${m(E2, "font-size")} is not positive; measured as written`
      ) : E2.has("font-size") && (D2 == null ? void 0 : D2.kind) !== "px" && V(
        M,
        E2,
        "font-size",
        "not-rendered",
        `font-size: ${m(E2, "font-size")} is not measured; 12px is used`
      );
      const H = {
        fontSize: D2 !== null && (D2.kind === "px" || D2.kind === "percent") ? q() : 12,
        fontStyle: m(E2, "-unity-font-style") || "normal",
        whiteSpace: m(E2, "white-space") || "normal",
        textGenerator: N2
      };
      F2 === "unity-text-element--inner-input-field-component" && / {2}|^ | $/m.test(S2) && (H.whiteSpace = H.whiteSpace === "normal" ? "pre-wrap" : "pre");
      const P2 = (K = i.fonts) == null ? void 0 : K.get(E2);
      if (r === "runtime" && P2 === void 0 && (H.faceInfo = nn(S2)), P2 !== void 0) {
        H.fontFamily = P2.family;
        const A = P2.faceInfo;
        A === void 0 && N2 === "standard" && V(
          M,
          E2,
          "-unity-font-definition",
          "not-rendered",
          "-unity-font-definition: host font has no FaceInfo lineHeight; later Standard lines cannot be placed as Unity does"
        ), A !== void 0 && (Number.isFinite(A.pointSize) && A.pointSize > 0 && Number.isFinite(A.ascentLine) && Number.isFinite(A.descentLine) ? H.faceInfo = A : V(
          M,
          E2,
          "-unity-font-definition",
          "invalid-value",
          "-unity-font-definition: invalid FaceInfo; measured without FaceInfo"
        ));
      }
      for (const [A, U] of [
        ["letter-spacing", "letterSpacing"],
        ["word-spacing", "wordSpacing"],
        ["-unity-paragraph-spacing", "paragraphSpacing"]
      ]) {
        const j2 = y2(E2, A, M);
        (j2 == null ? void 0 : j2.kind) === "px" && (H[U] = j2.value);
      }
      let z = (G = E2.get("-unity-text-generator")) == null ? void 0 : G.origin;
      for (; (z == null ? void 0 : z.kind) === "inherited"; ) z = z.origin;
      const Y2 = (z == null ? void 0 : z.kind) === "rule" || (z == null ? void 0 : z.kind) === "inline";
      if (r === "editor" && !Y2 && ((H.letterSpacing ?? 0) !== 0 || (H.wordSpacing ?? 0) !== 0) && s2.push({
        kind: "version-dependent",
        reason: "version-dependent",
        node: M.id,
        subject: { kind: "property", property: "-unity-text-generator", value: "", affectsLayout: true },
        message: "Unity 6000.0.40f1's editor theme spaces this text with the standard text generator and 6000.3.25f1's with advanced; drawn as advanced"
      }), S2 === "" && M.name.local === "TextField") {
        v.setMeasureFunc((A, U, j2, Q) => {
          const ee = rn(1, H.fontSize, H.faceInfo ?? _e, 0, 0, H.textGenerator);
          return { width: 0, height: Q === MeasureMode.AtMost && Number.isFinite(j2) ? Math.min(ee, j2) : ee };
        });
        return;
      }
      v.setMeasureFunc((A, U, j2, Q) => {
        var Z;
        const ee = i.measureText(
          S2,
          H,
          m(E2, "position") !== "absolute" && Number.isFinite(A) ? A : 0
        ), ue = U === MeasureMode.AtMost && Number.isFinite(A) && m(E2, "position") !== "absolute" && F2 !== "unity-text-element--inner-input-field-component", ce = Q === MeasureMode.AtMost && Number.isFinite(j2) && m(E2, "position") !== "absolute" && !(F2 === "unity-text-element--inner-input-field-component" && me((Z = M.attributes.find((ne) => ne.name === "multiline")) == null ? void 0 : Z.value) === true);
        return {
          width: ue ? Math.min(ee.width, A) : ee.width,
          height: ce ? Math.min(ee.height, j2) : ee.height
        };
      }), R2 && r === "editor" && s2.push({
        kind: "version-dependent",
        reason: "version-dependent",
        node: M.id,
        subject: { kind: "control", type: M.name.local },
        message: `<${M.name.local}> ${M.name.local === "GroupBox" ? "title" : "text"} of only spaces is 0px high on Unity 6000.0.40f1 and 15px on 6000.3.25f1 (editor theme); drawn as 6000.3.25f1`
      });
    }
    function ie(v, S2) {
      var K, G, A;
      if (["Slider", "SliderInt", "ProgressBar"].includes(v.name.local) && Te(v).invalid) {
        const U = (K = v.attributes.find((Q) => Q.name === "value")) == null ? void 0 : K.value, j2 = Number.isNaN(Number(U)) ? "a number" : "a whole number";
        s2.push({
          kind: "malformed",
          reason: "invalid-value",
          node: v.id,
          subject: { kind: "control", type: v.name.local },
          message: `<${v.name.local} value="${U}"> is not ${j2}; the default ${Te(v).value} is used`
        });
      }
      if (fe(v)) {
        v.name.local === "Bindings" && !B && (B = true, s2.push({
          kind: "unsupported-control",
          message: "Data bindings are not evaluated in this preview; bound values show as written",
          node: v.id,
          reason: "not-rendered",
          subject: { kind: "control", type: "Bindings" }
        }));
        return;
      }
      const E2 = n.get(v.id) ?? /* @__PURE__ */ new Map(), M = o.Node.create();
      h.push(M), T2++, Ee++, p.set(v, M), g.push(v), I2(M, E2, v), S2 !== null && S2.insertChild(M, S2.getChildCount());
      const { spec: F2, fallback: O } = le(v), N2 = C2(v), R2 = F2.hasText && N2 !== void 0 && N2.length > 0;
      if (r === "editor" && v.name.local === "Button" && !R2 && s2.push({
        kind: "version-dependent",
        reason: "version-dependent",
        node: v.id,
        subject: { kind: "control", type: "Button" },
        message: "<Button> with no text is 4px high on Unity 6000.0.40f1 and 19px on 6000.3.25f1 (editor theme); drawn as 6000.0.40f1"
      }), O) {
        const U = W(v);
        s2.push({
          kind: "unsupported-control",
          message: `<${v.name.local}> has no renderer in this version and is drawn as a plain VisualElement` + (U.length === 0 ? "" : `; its ${U.join(" and ")} attribute${U.length > 1 ? "s are" : " is"} not drawn`),
          node: v.id,
          reason: "not-rendered",
          subject: { kind: "control", type: v.name.local }
        });
      }
      const D2 = ((G = v.attributes.find((U) => U.name === "enable-rich-text")) == null ? void 0 : G.value) ?? "", q = /<\/?(?:a|align|allcaps|alpha|b|br|color|cspace|font|font-weight|gradient|i|indent|line-height|line-indent|lowercase|margin|mark|mspace|nobr|noparse|pos|s|size|smallcaps|space|sprite|style|sub|sup|u|uppercase|voffset|width|link)(?:[=\s][^<>]*)?>/i;
      if (R2 && D2.trim().toLowerCase() !== "false" && q.test(N2) && s2.push({
        kind: "unsupported-property",
        reason: "not-rendered",
        node: v.id,
        message: 'Unity interprets rich text tags here (enable-rich-text is on by default), while this preview draws them as plain characters, so size and position can differ. Use enable-rich-text="false" only if you want literal tags.',
        subject: { kind: "property", property: "enable-rich-text", value: D2, affectsLayout: true }
      }), R2 && !E2.has("-unity-font-definition") && !E2.has("-unity-font")) {
        const U = /[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af\u3400-\u4dbf\u4e00-\u9fff\u3040-\u30ff]/u.exec(N2);
        if (U !== null) {
          const j2 = U[0].codePointAt(0), Q = j2 >= 12352 && j2 <= 12543 ? "kana" : j2 >= 13312 && j2 <= 19903 || j2 >= 19968 && j2 <= 40959 ? "han" : "hangul", ee = { hangul: "Hangul", han: "Han (CJK ideographs)", kana: "Kana" }[Q];
          s2.push({
            kind: "unsupported-property",
            reason: "font-fallback",
            node: v.id,
            message: `The ${r === "runtime" ? "runtime default font (Arial SDF)" : "editor default font (Inter-Regular SDF)"} has no glyphs for ${ee}; Unity draws it with a fallback font whose height can differ (measured 1\u20134px taller).` + (Q === "hangul" ? "" : " Unity's box width was measured 6\u201387px narrower than this preview's (10\u201332px font sizes); this preview's width depends on the device's fallback font." + (r === "runtime" ? " These figures were measured in the editor panel; the runtime panel has not been measured for them." : "")),
            subject: { kind: "property", property: "-unity-font-definition", value: "", affectsLayout: true, missingGlyphs: Q }
          });
        }
      }
      const H = ["TextElement", "RepeatButton"].includes(v.name.local) && v.children.some((U) => !fe(U));
      if (R2 && !H) {
        v.children.some((U) => !fe(U)) && f(
          `<${v.name.local}> has both a text attribute and children; children are not drawn`,
          v,
          { reason: "not-rendered", subject: { kind: "control", type: v.name.local } }
        ), X2(M, N2, E2, v);
        return;
      }
      const P2 = (A = i.images) == null ? void 0 : A.get(v.id), z = P2 == null ? void 0 : P2.asset;
      if (z && !v.children.some((U) => !fe(U))) {
        P2.ratio && M.setAspectRatio(P2.ratio);
        const U = (j2, Q, ee) => {
          const ue = j2 && j2 > 0 && Number.isFinite(j2) ? j2 : 0;
          return ee === MeasureMode.AtMost ? Math.min(Q, ue) : ue;
        };
        M.setMeasureFunc((j2, Q, ee, ue) => ({
          width: U(z.width, j2, Q),
          height: U(z.height, ee, ue)
        }));
      }
      let Y2 = M;
      if (F2.parts.length > 0) {
        const U = [], j2 = [], Q = t.get(v.id), ee = /* @__PURE__ */ new Map();
        for (const [ue, ce] of F2.parts.entries()) {
          const Z = Wt(v, ce);
          if (ce.kind === "leading-text" && !Z) continue;
          const ne = (Q == null ? void 0 : Q.get(ce.name)) ?? /* @__PURE__ */ new Map(), pe = o.Node.create();
          h.push(pe), T2++, Ee++, I2(pe, ne, v);
          const ct = Qe(F2.parts, ue), De = ct === null ? null : ee.get(ct) ?? null, dt = De === null ? M : j2[De];
          dt.insertChild(pe, dt.getChildCount()), ee.set(ue, j2.length), Z !== void 0 ? X2(pe, Z, ne, v, ce.name) : F2.fileChildrenHost !== "owner" && (Y2 = pe), j2.push(pe), U.push({
            name: ce.name,
            owner: v.id,
            parent: De,
            ...Z !== void 0 ? { text: Z } : {},
            box: { left: 0, top: 0, width: 0, height: 0 },
            style: ne
          });
        }
        d.set(v.id, U), c.set(v.id, j2);
      }
      for (const U of v.children) ie(U, Y2);
    }
    try {
      let v = function(M, F2, O) {
        const N2 = p.get(M);
        if (N2 === void 0) return;
        const R2 = N2.getComputedLayout(), D2 = xt(N2);
        let q = F2 + R2.left + D2.dx, H = O + R2.top + D2.dy;
        a.set(M.id, { left: q, top: H, width: R2.width, height: R2.height });
        const P2 = d.get(M.id), z = c.get(M.id), { spec: Y2 } = le(M);
        P2 !== void 0 && z !== void 0 && P2.forEach((K, G) => {
          const A = z[G].getComputedLayout(), U = xt(z[G]), j2 = K.parent === null || K.parent === void 0 ? a.get(M.id) : P2[K.parent].box;
          K.box = {
            left: j2.left + A.left + U.dx,
            top: j2.top + A.top + U.dy,
            width: A.width,
            height: A.height
          }, K.text === void 0 && Y2.fileChildrenHost !== "owner" && (q = K.box.left, H = K.box.top);
        });
        for (const K of M.children) v(K, q, H);
      };
      ie(e, null);
      const S2 = p.get(e);
      S2.setWidth(i.size.width), S2.setHeight(i.size.height), S2.setPositionType(PositionType.Relative), S2.calculateLayout(i.size.width, i.size.height, Direction.LTR);
      const E2 = /* @__PURE__ */ new Map();
      for (let M = 0; M < 3; M++) {
        let F2 = false;
        for (const [O, N2] of d) {
          const R2 = c.get(O);
          if (R2 === void 0) continue;
          const D2 = N2.findIndex((K) => K.name === "unity-content-viewport"), q = N2.findIndex((K) => K.name === "unity-content-container");
          if (D2 === -1 || q === -1) continue;
          const H = R2[D2].getComputedLayout(), z = R2[q].getComputedLayout().height > H.height + 0.01, Y2 = On(z, r);
          (E2.get(O) ?? 0) !== Y2 && (E2.set(O, Y2), R2[D2].setMargin(Edge.Right, Y2), F2 = true);
        }
        if (!F2) break;
        S2.calculateLayout(i.size.width, i.size.height, Direction.LTR);
      }
      for (const [M] of p) {
        if (M.name.local !== "ProgressBar") continue;
        const F2 = d.get(M.id), O = c.get(M.id), N2 = O[F2.findIndex((Y2) => Y2.name === "unity-progress-bar__background")], R2 = O[F2.findIndex((Y2) => Y2.name === "unity-progress-bar__progress")], { high: D2, value: q } = Te(M), H = Math.floor(N2.getComputedLayout().width - 2), P2 = D2 === 0 ? 0 : H * q / D2, z = Number.isFinite(P2) && P2 > 0 ? P2 : 0;
        R2.setPosition(Edge.Right, H - z), r === "editor" && z === 0 && s2.push({
          kind: "version-dependent",
          reason: "version-dependent",
          node: M.id,
          subject: { kind: "control", type: "ProgressBar" },
          message: "<ProgressBar> at or below low-value is 1px wide on Unity 6000.0.40f1 and 0px on 6000.3.25f1 (editor theme); drawn as 6000.3.25f1"
        });
      }
      [...p.keys()].some((M) => M.name.local === "ProgressBar") && S2.calculateLayout(i.size.width, i.size.height, Direction.LTR), v(e, 0, 0);
      for (const [M, F2] of d) {
        const O = F2.find((G) => G.name === "unity-drag-container"), N2 = F2.find((G) => G.name === "unity-dragger");
        if (O === void 0 || N2 === void 0) continue;
        const R2 = [...p.keys()].find((G) => G.id === M), { low: D2, high: q, value: H } = Te(R2), P2 = q === D2 ? 0 : (H - D2) / (q - D2);
        let z = Number.isFinite(P2) ? Math.min(1, Math.max(0, P2)) : 0;
        me((J = R2.attributes.find((G) => G.name === "inverted")) == null ? void 0 : J.value) === true && (z = 1 - z);
        const K = Ut((oe = R2.attributes.find((G) => G.name === "direction")) == null ? void 0 : oe.value) ? `0px ${(1 - z) * (O.box.height - N2.box.height)}px` : `${z * (O.box.width - N2.box.width)}px 0px`;
        for (const G of F2.filter((A) => A.name === "unity-dragger" || A.name === "unity-dragger-border")) {
          const A = new Map(G.style);
          A.set("translate", { value: K, origin: {
            kind: "builtin-theme",
            selector: `#${G.name}`,
            property: "translate",
            unityVersion: "6000.3.25f1"
          } }), G.style = A;
        }
      }
      return {
        boxes: a,
        parts: d,
        painted: g,
        warnings: s2,
        dispose() {
          l || (l = true, S2.freeRecursive(), Ee -= T2, p.clear(), c.clear());
        }
      };
    } catch (v) {
      const S2 = h.filter((E2) => E2.getParent() === null);
      for (const E2 of S2) E2.freeRecursive();
      throw Ee -= T2, v;
    }
  }
  var fi = {
    gridAndGap: "The Unity 6.7 reference specifies track sizes, placement, alignment or spacing between items",
    visual67: "The Unity 6.7 reference specifies a shadow, mesh curvature or stacking order after layout",
    measuredTextLayout: "Measured layout effect in Unity probes, 2026-10-15/16 (tests/text-cohort/unity and tests/layout/unity); auto-size grew 32x15 to 99x49 on 6000.3.25f1",
    measuredTextPaint: "Measured paint-only effect in Unity probes, 2026-10-15/16 (tests/layout/unity)",
    yoga: "A flexbox style input of Yoga, which UI Toolkit lays out with (CLAUDE.md rule 1); many are compared in the golden set",
    box: "Margin, padding and border widths are part of the box Yoga sizes and places",
    aspectRatio: "Yoga sizes a box from aspect-ratio, which Unity passes through from 6.3",
    all: "Resets every property at once, layout properties included",
    textSize: "Font size sets the measured size of an auto-sized text element",
    textMeasureInferred: "Changes glyph metrics or spacing, which feed the text measurement that sizes an auto-sized text element",
    autoSizeInferred: "Fits the text to the element box rather than the box to the text",
    renderingModeInferred: "Chooses how glyphs are rasterised in the Editor, not how they are measured",
    ellipsisInferred: "Truncates text inside a box that is already sized",
    textAlign: "Places text inside its box; the box does not move (the Step 6 eye check saw it only by looking)",
    textEffectInferred: "Draws around glyphs that are already placed",
    colour: "Colour and corner rounding of a box that is already placed",
    visibility: "Hidden elements keep their space; only display: none removes it",
    transform: "Transforms apply after layout and do not move siblings (Unity Manual, USS transform)",
    background: "Draws inside the box; a VisualElement is not sized by its background",
    overflowInferred: "Clips descendants; with this Yoga version hidden never moved a box (property sheet), and Unity runs Yoga too",
    clipBoxInferred: "Chooses the clipping rectangle, not any box",
    effectInferred: "Post-processes pixels that are already drawn",
    cursor: "Pointer appearance only; nothing is drawn or laid out",
    timeInferred: "Changes values over time; a settled frame, which is what this preview draws, is unaffected"
  };
  var pi = [
    ["align-content", "6000.0", false, "layout", "layout", "yoga"],
    ["align-items", "6000.0", false, "layout", "layout", "yoga"],
    ["align-self", "6000.0", false, "layout", "layout", "yoga"],
    ["all", "6000.0", false, "none", "layout", "all"],
    ["animation", "6000.7", false, "none", "none", "timeInferred"],
    ["animation-delay", "6000.7", false, "none", "none", "timeInferred"],
    ["animation-direction", "6000.7", false, "none", "none", "timeInferred"],
    ["animation-duration", "6000.7", false, "none", "none", "timeInferred"],
    ["animation-iteration-count", "6000.7", false, "none", "none", "timeInferred"],
    ["animation-name", "6000.7", false, "none", "none", "timeInferred"],
    ["animation-play-state", "6000.6", false, "none", "none", "timeInferred"],
    ["aspect-ratio", "6000.3", false, "layout", "layout", "aspectRatio"],
    ["backdrop-filter", "6000.6", false, "none", "paint", "effectInferred"],
    ["background-color", "6000.0", false, "paint", "paint", "colour"],
    ["background-image", "6000.0", false, "paint", "paint", "background"],
    ["background-position", "6000.0", false, "paint", "paint", "background"],
    ["background-position-x", "6000.0", false, "none", "paint", "background"],
    ["background-position-y", "6000.0", false, "none", "paint", "background"],
    ["background-repeat", "6000.0", false, "paint", "paint", "background"],
    ["background-size", "6000.0", false, "paint", "paint", "background"],
    ["border-bottom-color", "6000.0", false, "paint", "paint", "colour"],
    ["border-bottom-left-radius", "6000.0", false, "paint", "paint", "colour"],
    ["border-bottom-right-radius", "6000.0", false, "paint", "paint", "colour"],
    ["border-bottom-width", "6000.0", false, "layout", "layout", "box"],
    ["border-color", "6000.0", false, "paint", "paint", "colour"],
    ["border-left-color", "6000.0", false, "paint", "paint", "colour"],
    ["border-left-width", "6000.0", false, "layout", "layout", "box"],
    ["border-radius", "6000.0", false, "paint", "paint", "colour"],
    ["border-right-color", "6000.0", false, "paint", "paint", "colour"],
    ["border-right-width", "6000.0", false, "layout", "layout", "box"],
    ["border-top-color", "6000.0", false, "paint", "paint", "colour"],
    ["border-top-left-radius", "6000.0", false, "paint", "paint", "colour"],
    ["border-top-right-radius", "6000.0", false, "paint", "paint", "colour"],
    ["border-top-width", "6000.0", false, "layout", "layout", "box"],
    ["border-width", "6000.0", false, "layout", "layout", "box"],
    ["bottom", "6000.0", false, "layout", "layout", "yoga"],
    ["box-shadow", "6000.7", false, "paint", "paint", "visual67"],
    ["color", "6000.0", true, "paint", "paint", "colour"],
    ["column-gap", "6000.7", false, "layout", "layout", "gridAndGap"],
    ["cursor", "6000.0", false, "paint", "none", "cursor"],
    ["display", "6000.0", false, "layout", "layout", "yoga"],
    ["filter", "6000.3", false, "none", "paint", "measuredTextPaint"],
    ["flex", "6000.0", false, "layout", "layout", "yoga"],
    ["flex-basis", "6000.0", false, "layout", "layout", "yoga"],
    ["flex-direction", "6000.0", false, "layout", "layout", "yoga"],
    ["flex-grow", "6000.0", false, "layout", "layout", "yoga"],
    ["flex-shrink", "6000.0", false, "layout", "layout", "yoga"],
    ["flex-wrap", "6000.0", false, "layout", "layout", "yoga"],
    ["font-size", "6000.0", true, "layout", "layout", "textSize"],
    ["gap", "6000.7", false, "layout", "layout", "gridAndGap"],
    ["grid-auto-columns", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-auto-flow", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-auto-rows", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-column", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-column-end", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-column-start", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-row", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-row-end", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-row-start", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-template-columns", "6000.7", false, "none", "layout", "gridAndGap"],
    ["grid-template-rows", "6000.7", false, "none", "layout", "gridAndGap"],
    ["height", "6000.0", false, "layout", "layout", "yoga"],
    ["justify-content", "6000.0", false, "layout", "layout", "yoga"],
    ["justify-items", "6000.7", false, "none", "layout", "gridAndGap"],
    ["justify-self", "6000.7", false, "none", "layout", "gridAndGap"],
    ["left", "6000.0", false, "layout", "layout", "yoga"],
    ["letter-spacing", "6000.0", true, "layout", "layout", "measuredTextLayout"],
    ["margin", "6000.0", false, "layout", "layout", "box"],
    ["margin-bottom", "6000.0", false, "layout", "layout", "box"],
    ["margin-left", "6000.0", false, "layout", "layout", "box"],
    ["margin-right", "6000.0", false, "layout", "layout", "box"],
    ["margin-top", "6000.0", false, "layout", "layout", "box"],
    ["max-height", "6000.0", false, "layout", "layout", "yoga"],
    ["max-width", "6000.0", false, "layout", "layout", "yoga"],
    ["min-height", "6000.0", false, "layout", "layout", "yoga"],
    ["min-width", "6000.0", false, "layout", "layout", "yoga"],
    ["opacity", "6000.0", false, "paint", "paint", "colour"],
    // Yoga receives hidden. Only clipping changes with this Yoga version.
    ["overflow", "6000.0", false, "paint", "paint", "overflowInferred"],
    ["padding", "6000.0", false, "layout", "layout", "box"],
    ["padding-bottom", "6000.0", false, "layout", "layout", "box"],
    ["padding-left", "6000.0", false, "layout", "layout", "box"],
    ["padding-right", "6000.0", false, "layout", "layout", "box"],
    ["padding-top", "6000.0", false, "layout", "layout", "box"],
    ["position", "6000.0", false, "layout", "layout", "yoga"],
    ["right", "6000.0", false, "layout", "layout", "yoga"],
    ["rotate", "6000.0", false, "paint", "paint", "transform"],
    ["row-gap", "6000.7", false, "layout", "layout", "gridAndGap"],
    ["scale", "6000.0", false, "paint", "paint", "transform"],
    ["text-overflow", "6000.0", false, "paint", "paint", "measuredTextPaint"],
    ["text-shadow", "6000.0", true, "none", "paint", "measuredTextPaint"],
    ["top", "6000.0", false, "layout", "layout", "yoga"],
    ["transform-origin", "6000.0", false, "paint", "paint", "transform"],
    ["transition", "6000.0", false, "none", "none", "timeInferred"],
    ["transition-delay", "6000.0", false, "none", "none", "timeInferred"],
    ["transition-duration", "6000.0", false, "none", "none", "timeInferred"],
    ["transition-property", "6000.0", false, "none", "none", "timeInferred"],
    ["transition-timing-function", "6000.0", false, "none", "none", "timeInferred"],
    ["translate", "6000.0", false, "paint", "paint", "transform"],
    ["-unity-animation-clip", "6000.6", false, "none", "none", "timeInferred"],
    ["-unity-background-image-tint-color", "6000.0", false, "none", "paint", "background"],
    ["-unity-background-scale-mode", "6000.0", false, "paint", "paint", "background"],
    ["-unity-curvature", "6000.7", false, "none", "paint", "visual67"],
    ["-unity-editor-text-rendering-mode", "6000.0", true, "none", "paint", "measuredTextPaint"],
    ["-unity-font", "6000.0", true, "none", "layout", "textMeasureInferred"],
    ["-unity-font-definition", "6000.0", true, "none", "layout", "measuredTextLayout"],
    ["-unity-font-style", "6000.0", true, "layout", "layout", "measuredTextLayout"],
    ["-unity-material", "6000.3", true, "none", "paint", "effectInferred"],
    ["-unity-overflow-clip-box", "6000.0", false, "none", "paint", "measuredTextPaint"],
    ["-unity-paragraph-spacing", "6000.0", true, "layout", "layout", "measuredTextLayout"],
    ["-unity-slice-bottom", "6000.0", false, "none", "paint", "background"],
    ["-unity-slice-left", "6000.0", false, "none", "paint", "background"],
    ["-unity-slice-right", "6000.0", false, "none", "paint", "background"],
    ["-unity-slice-scale", "6000.0", false, "none", "paint", "background"],
    ["-unity-slice-top", "6000.0", false, "none", "paint", "background"],
    ["-unity-slice-type", "6000.0", false, "none", "paint", "background"],
    ["-unity-text-align", "6000.0", true, "paint", "paint", "textAlign"],
    ["-unity-text-auto-size", "6000.3", true, "none", "layout", "measuredTextLayout"],
    ["-unity-text-generator", "6000.0", true, "layout", "layout", "measuredTextLayout"],
    ["-unity-text-outline", "6000.0", false, "none", "paint", "measuredTextPaint"],
    ["-unity-text-outline-color", "6000.0", true, "none", "paint", "measuredTextPaint"],
    ["-unity-text-outline-width", "6000.0", true, "none", "paint", "measuredTextPaint"],
    ["-unity-text-overflow-position", "6000.0", false, "none", "paint", "measuredTextPaint"],
    ["visibility", "6000.0", true, "paint", "paint", "visibility"],
    ["white-space", "6000.0", true, "layout", "layout", "measuredTextLayout"],
    ["width", "6000.0", false, "layout", "layout", "yoga"],
    ["word-spacing", "6000.0", true, "layout", "layout", "measuredTextLayout"],
    ["z-index", "6000.7", false, "paint", "paint", "visual67"]
  ];
  var on = pi.map(
    ([e, n, t, i, r, o]) => ({
      name: e,
      since: n,
      inherited: t,
      handling: i,
      unity: r,
      basis: fi[o],
      inferred: o.endsWith("Inferred")
    })
  );
  var hi = new Map(on.map((e) => [e.name, e]));
  function mi(e) {
    return hi.get(e);
  }
  var gi = {
    "font-family": ["-unity-font-definition"],
    "font-weight": ["-unity-font-style"],
    "font-style": ["-unity-font-style"],
    "text-align": ["-unity-text-align"],
    transform: ["translate", "rotate", "scale"],
    "border-image": ["-unity-slice-left", "-unity-slice-top", "-unity-slice-right", "-unity-slice-bottom"],
    "vertical-align": ["-unity-text-align"],
    font: ["font-size", "-unity-font-definition", "-unity-font-style"],
    inset: ["top", "right", "bottom", "left"],
    "overflow-x": ["overflow"],
    "overflow-y": ["overflow"]
  };
  var bi = {
    "-unity-font": "font not loaded by this preview; the browser default is used",
    "-unity-font-definition": "font not loaded by this preview; the browser default is used",
    transition: "not animated by this preview",
    "transition-delay": "not animated by this preview",
    "transition-duration": "not animated by this preview",
    "transition-property": "not animated by this preview",
    "transition-timing-function": "not animated by this preview",
    "animation-play-state": "not animated by this preview",
    "-unity-animation-clip": "not animated by this preview"
  };
  var yi = "6000.7";
  function wt(e) {
    const [n, t] = e.split(".");
    return `${n.replace(/000$/, "")}.${t}`;
  }
  function sn(e, n) {
    if (e.startsWith("--")) return null;
    const t = mi(e);
    if (t === void 0) {
      const s2 = gi[e];
      return {
        message: `${e}: not in the USS property reference up to Unity ${wt(yi)}; ignored` + (s2 === void 0 ? "" : `; USS uses ${s2.join(", ")}`),
        reason: "not-uss",
        subject: { kind: "property", property: e, value: n, ...s2 === void 0 ? {} : { replacements: s2 } }
      };
    }
    const i = { kind: "property", property: e, value: n };
    if ((e.includes("color") || e === "text-shadow") && /hsla?\(/i.test(n))
      return {
        reason: "invalid-value",
        message: `${e}: Unity 6000.3 stops styling from this element on at this value; 6000.0 draws it black`,
        subject: { ...i, unityEffect: { kind: "unstyled-from-here", versions: ["6000.3"] } }
      };
    if ((e === "transition-timing-function" || e === "transition") && /cubic-bezier\(/i.test(n))
      return {
        reason: "invalid-value",
        message: `${e}: Unity stops styling from this element on at cubic-bezier()`,
        subject: { ...i, unityEffect: { kind: "unstyled-from-here", versions: ["6000.0", "6000.3"] } }
      };
    if (e === "opacity" && n.trim().endsWith("%"))
      return { reason: "invalid-value", message: "opacity: Unity reads 50% as 50 (fully opaque), this preview draws it half-transparent", subject: i };
    if (n.trim() === "inherit")
      return { reason: "invalid-value", message: `${e}: USS has initial but not inherit; Unity resolved color: inherit to transparent`, subject: i };
    const r = t.unity === "layout", o = t.since === "6000.0" ? "" : ` (Unity ${wt(t.since)}+)`;
    return t.handling === "paint" && r ? {
      message: `${e}${o}: drawn, but left out of text measurement by this preview`,
      reason: "not-rendered",
      subject: { kind: "property", property: e, value: n, since: t.since, affectsLayout: r, applied: "paint" }
    } : t.handling !== "none" ? null : {
      message: `${e}${o}: ${bi[e] ?? "not drawn by this preview"}` + (e === "filter" && /[\w-]+\(/.test(n) ? "; Unity 6000.0 stops styling from this element on" : ""),
      reason: "not-rendered",
      subject: {
        kind: "property",
        property: e,
        value: n,
        since: t.since,
        affectsLayout: r,
        // Same probes/dumps, measured 2026-10-15: filter functions poison 6000.0 only.
        ...e === "filter" && /[\w-]+\(/.test(n) ? { unityEffect: { kind: "unstyled-from-here", versions: ["6000.0"] } } : {}
      }
    };
  }
  var ve = ["hover", "active", "inactive", "focus", "disabled", "enabled", "checked"];
  var xi = new Set(on.filter((e) => e.inherited).map((e) => e.name));
  function wi(e) {
    return e.startsWith("--") || xi.has(e);
  }
  function Ne(e) {
    const n = [];
    let t = 0, i = -1;
    for (let r = 0; r < e.length; r++) {
      const o = e[r];
      o === "(" ? t++ : o === ")" && (t = Math.max(0, t - 1)), t === 0 && /\s/.test(o) ? i >= 0 && (n.push(e.slice(i, r)), i = -1) : i < 0 && (i = r);
    }
    return i >= 0 && n.push(e.slice(i)), n;
  }
  function vi(e) {
    const [n, t, i, r] = e;
    return n === void 0 ? null : t === void 0 ? [n, n, n, n] : i === void 0 ? [n, t, n, t] : r === void 0 ? [n, t, i, t] : [n, t, i, r];
  }
  var ki = {
    margin: ["margin-top", "margin-right", "margin-bottom", "margin-left"],
    padding: ["padding-top", "padding-right", "padding-bottom", "padding-left"],
    "border-width": [
      "border-top-width",
      "border-right-width",
      "border-bottom-width",
      "border-left-width"
    ],
    "border-color": [
      "border-top-color",
      "border-right-color",
      "border-bottom-color",
      "border-left-color"
    ],
    // Radii run clockwise from the top-left corner, not top/right/bottom/left.
    "border-radius": [
      "border-top-left-radius",
      "border-top-right-radius",
      "border-bottom-right-radius",
      "border-bottom-left-radius"
    ]
  };
  function vt(e) {
    return /^-?(\d+\.?\d*|\.\d+)$/.test(e);
  }
  function _i(e) {
    const [n, t, i] = e;
    return n === void 0 ? [] : n === "none" ? [["flex-grow", "0"], ["flex-shrink", "0"], ["flex-basis", "auto"]] : n === "auto" ? [["flex-grow", "1"], ["flex-shrink", "1"], ["flex-basis", "auto"]] : t === void 0 ? vt(n) ? [["flex-grow", n], ["flex-shrink", "1"], ["flex-basis", "0"]] : [["flex-grow", "0"], ["flex-shrink", "1"], ["flex-basis", n]] : i === void 0 ? vt(t) ? [["flex-grow", n], ["flex-shrink", t], ["flex-basis", "0"]] : [["flex-grow", n], ["flex-shrink", "1"], ["flex-basis", t]] : [["flex-grow", n], ["flex-shrink", t], ["flex-basis", i]];
  }
  function kt(e, n) {
    return e === "gap" && n.includes("var(") ? [["row-gap", n, "gap"], ["column-gap", n, "gap"]] : ot(e, n);
  }
  function ot(e, n) {
    if (e === "flex") return _i(Ne(n));
    if (e === "gap") {
      const [r, o, s2] = Ne(n);
      return r === void 0 || s2 !== void 0 ? [["row-gap", n], ["column-gap", n]] : [["row-gap", r], ["column-gap", o ?? r]];
    }
    const t = ki[e];
    if (t === void 0) return [[e, n]];
    const i = vi(Ne(n));
    return i === null ? [[e, n]] : t.map((r, o) => [r, i[o]]);
  }
  function an(e) {
    return e ? typeof e == "string" ? { url: e } : "url" in e && e.url ? e : null : null;
  }
  var ln = "repeating-linear-gradient(45deg, rgba(255,0,255,0.35) 0 6px, rgba(0,0,0,0) 6px 12px)";
  var Si = ["top", "right", "bottom", "left"];
  var $i = {
    normal: { weight: "normal", style: "normal" },
    bold: { weight: "bold", style: "normal" },
    italic: { weight: "normal", style: "italic" },
    "bold-and-italic": { weight: "bold", style: "italic" }
  };
  var Ti = {
    upper: "flex-start",
    middle: "center",
    lower: "flex-end"
  };
  var Ei = {
    left: "flex-start",
    center: "center",
    right: "flex-end"
  };
  var Se = {
    "stretch-to-fill": "100% 100%",
    "scale-and-crop": "cover",
    "scale-to-fit": "contain"
  };
  var _t = "stretch-to-fill";
  function st(e) {
    const n = /^(url|resource)\(\s*(["']?)(.*?)\2\s*\)$/.exec(re(e).trim());
    return n === null ? null : { form: n[1], path: n[3] };
  }
  function at(e) {
    const n = [];
    let t = 0, i = 0;
    for (let r = 0; r < e.length; r++) {
      const o = e[r];
      o === "(" ? t++ : o === ")" ? t-- : o === "," && t === 0 && (n.push(e.slice(i, r)), i = r + 1);
    }
    return n.push(e.slice(i)), n.map((r) => r.trim().replace(/\s+/g, " "));
  }
  function Ii(e) {
    if (e === "none" || e === "initial") return "none";
    if (at(e).length !== 1) return null;
    const n = Ne(e), t = n[0] === "inset";
    t && n.shift();
    let i = "black";
    return Ie(n[0] ?? "") ? i = n.shift() : Ie(n[n.length - 1] ?? "") && (i = n.pop()), n.length < 2 || n.length > 4 || !n.every((r) => r === "0" || /^-?(?:\d+\.?\d*|\.\d+)px$/.test(r)) || n[2] !== void 0 && parseFloat(n[2]) < 0 ? null : (t ? "inset " : "") + n.join(" ") + " " + i;
  }
  var Mi = /* @__PURE__ */ new Set(["top", "bottom"]);
  var Ai = /* @__PURE__ */ new Set(["left", "right"]);
  var Oi = /* @__PURE__ */ new Set([
    "aliceblue",
    "antiquewhite",
    "aqua",
    "aquamarine",
    "azure",
    "beige",
    "bisque",
    "black",
    "blanchedalmond",
    "blue",
    "blueviolet",
    "brown",
    "burlywood",
    "cadetblue",
    "chartreuse",
    "chocolate",
    "coral",
    "cornflowerblue",
    "cornsilk",
    "crimson",
    "cyan",
    "darkblue",
    "darkcyan",
    "darkgoldenrod",
    "darkgray",
    "darkgreen",
    "darkgrey",
    "darkkhaki",
    "darkmagenta",
    "darkolivegreen",
    "darkorange",
    "darkorchid",
    "darkred",
    "darksalmon",
    "darkseagreen",
    "darkslateblue",
    "darkslategray",
    "darkslategrey",
    "darkturquoise",
    "darkviolet",
    "deeppink",
    "deepskyblue",
    "dimgray",
    "dimgrey",
    "dodgerblue",
    "firebrick",
    "floralwhite",
    "forestgreen",
    "gainsboro",
    "ghostwhite",
    "gold",
    "gray",
    "green",
    "goldenrod",
    "greenyellow",
    "grey",
    "honeydew",
    "hotpink",
    "indianred",
    "indigo",
    "ivory",
    "khaki",
    "lavender",
    "lavenderblush",
    "lawngreen",
    "lemonchiffon",
    "lightblue",
    "lightcoral",
    "lightcyan",
    "lightgoldenrodyellow",
    "lightgray",
    "lightgreen",
    "lightgrey",
    "lightpink",
    "lightsalmon",
    "lightseagreen",
    "lightskyblue",
    "lightslategray",
    "lightslategrey",
    "lightsteelblue",
    "lightyellow",
    "lime",
    "limegreen",
    "linen",
    "magenta",
    "maroon",
    "mediumaquamarine",
    "mediumblue",
    "mediumorchid",
    "mediumpurple",
    "mediumseagreen",
    "mediumslateblue",
    "mediumspringgreen",
    "mediumturquoise",
    "mediumvioletred",
    "midnightblue",
    "mintcream",
    "mistyrose",
    "moccasin",
    "navajowhite",
    "navy",
    "oldlace",
    "olive",
    "olivedrab",
    "orange",
    "orangered",
    "orchid",
    "palegoldenrod",
    "palegreen",
    "paleturquoise",
    "palevioletred",
    "papayawhip",
    "peachpuff",
    "peru",
    "pink",
    "plum",
    "powderblue",
    "purple",
    "rebeccapurple",
    "red",
    "rosybrown",
    "royalblue",
    "saddlebrown",
    "salmon",
    "sandybrown",
    "seagreen",
    "seashell",
    "sienna",
    "silver",
    "skyblue",
    "slateblue",
    "slategray",
    "slategrey",
    "snow",
    "springgreen",
    "steelblue",
    "tan",
    "teal",
    "thistle",
    "tomato",
    "transparent",
    "turquoise",
    "violet",
    "wheat",
    "white",
    "whitesmoke",
    "yellow",
    "yellowgreen"
  ]);
  var Ni = /^-?(\d+\.?\d*|\.\d+)$/;
  function Ie(e) {
    if (/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(e)) return true;
    const n = /^(rgba?)\(([^()]*)\)$/i.exec(e);
    if (n !== null) {
      const t = n[2].split(",").map((i) => i.trim());
      return t.length === (n[1].toLowerCase() === "rgba" ? 4 : 3) && t.every((i) => Ni.test(i));
    }
    return Oi.has(e.toLowerCase());
  }
  var Ci = /^-?(\d+\.?\d*|\.\d+)(%|px)$/;
  function Ri(e) {
    var t, i;
    const n = (i = (t = e.get("z-index")) == null ? void 0 : t.value) == null ? void 0 : i.trim();
    return n !== void 0 && /^-?\d+$/.test(n) ? Number(n) : 0;
  }
  function Fi(e) {
    const n = [], t = [];
    for (const r of e) {
      const o = r.endsWith(")") ? -1 : r.lastIndexOf(" "), s2 = o < 0 ? null : r.slice(o + 1);
      if (s2 !== null && !s2.endsWith("%")) return null;
      n.push(o < 0 ? r : r.slice(0, o)), t.push(s2 === null ? null : Number.parseFloat(s2));
    }
    t[0] === null && (t[0] = 0), t[t.length - 1] === null && (t[t.length - 1] = 100);
    let i = -1 / 0;
    for (let r = 0; r < t.length; r++)
      t[r] !== null && (i = Math.max(i, t[r]), t[r] = i);
    for (let r = 1; r < t.length; r++) {
      if (t[r] !== null) continue;
      let o = r;
      for (; t[o] === null; ) o++;
      const s2 = t[r - 1], a = (t[o] - s2) / (o - r + 1);
      for (let d = r; d < o; d++) t[d] = s2 + a * (d - r + 1);
    }
    return n.map((r, o) => `${r} ${Math.round(t[o] * 1e3) / 1e3}%`);
  }
  var St = /* @__PURE__ */ new Set(["ellipse", "circle"]);
  var $t = /* @__PURE__ */ new Set(["closest-side", "closest-corner", "farthest-side", "farthest-corner"]);
  var Li = /* @__PURE__ */ new Set(["top", "right", "bottom", "left", "center"]);
  function ji(e) {
    const n = e.split(" "), t = n[0] ?? "";
    if (!St.has(t) && !$t.has(t) && t !== "at")
      return /^-?[\d.]/.test(t) ? `"${e}" gives a radius; the Unity 6.7 manual lists only shape, extent and position` : Ie(n.slice(0, -1).join(" ") || t) || Ie(e) ? false : `"${e}" is not a shape (ellipse, circle), an extent or "at <position>"`;
    const i = n.indexOf("at"), r = i < 0 ? n : n.slice(0, i), o = i < 0 ? [] : n.slice(i + 1), s2 = r.filter((d) => St.has(d)), a = r.filter((d) => $t.has(d));
    return s2.length > 1 || a.length > 1 || s2.length + a.length !== r.length ? `"${e}" is not a shape (ellipse, circle) with an optional extent` : i >= 0 && (o.length < 1 || o.length > 2 || !o.every((d) => Li.has(d) || /^-?(\d+\.?\d*|\.\d+)%$/.test(d))) ? `"${e}" is not "at" with one or two position keywords or percentages` : true;
  }
  function Di(e) {
    var g;
    const n = /^([a-z-]+)\((.*)\)$/is.exec(e.trim());
    if (n === null) return null;
    const t = n[1].toLowerCase();
    if (t === "repeating-linear-gradient" || t === "repeating-radial-gradient")
      return { kind: "unreadable", problem: `${t}() is not in the Unity 6.7 manual` };
    if (t !== "linear-gradient" && t !== "radial-gradient") return null;
    const i = t === "linear-gradient" ? "linear" : "radial", r = at(n[2]), o = r[0] ?? "";
    let s2 = null;
    if (i === "radial") {
      const p = ji(o);
      if (p === false) s2 = null;
      else if (p === true) s2 = o;
      else return { kind: "unreadable", problem: p };
    } else if (/^-?(\d+\.?\d*|\.\d+)(deg|turn|rad|grad)$/.test(o)) s2 = o;
    else if (/^to\b/.test(o)) {
      const p = o.split(" ").slice(1), c = p.filter((b2) => Mi.has(b2)), h = p.filter((b2) => Ai.has(b2));
      if (p.length < 1 || p.length > 2 || c.length > 1 || h.length > 1 || c.length + h.length !== p.length)
        return { kind: "unreadable", problem: `"${o}" is not a side or corner` };
      s2 = o;
    } else if (/^-?[\d.]/.test(o))
      return { kind: "unreadable", problem: `"${o}" is not an angle with a unit (deg, turn, rad, grad)` };
    const a = s2 === null ? r : r.slice(1);
    if (a.length < 2) return { kind: "unreadable", problem: "a gradient needs at least two color stops" };
    for (const p of a) {
      const c = p.endsWith(")") ? -1 : p.lastIndexOf(" "), h = c < 0 ? p : p.slice(0, c), b2 = c < 0 ? null : p.slice(c + 1);
      if (!Ie(h)) return { kind: "unreadable", problem: `"${p}" is not a color with an optional % or px position` };
      if (b2 !== null && !Ci.test(b2))
        return { kind: "unreadable", problem: `"${b2}" is not a % or px stop position` };
    }
    if (a.length <= 4) return { kind: i, css: `${t}(${r.join(", ")})`, stops: a.length };
    const d = ((g = Fi(a)) == null ? void 0 : g.slice(0, 4)) ?? a.slice(0, 4);
    return { kind: i, css: `${t}(${[...s2 === null ? [] : [s2], ...d].join(", ")})`, stops: a.length };
  }
  function Tt(e, n, t = {}) {
    var y2, k2;
    const i = {};
    let r = null;
    const o = [], s2 = (w) => {
      var I2;
      return (I2 = e.get(w)) == null ? void 0 : I2.value;
    }, a = (w, I2, C2 = {}) => {
      var B, V, X2;
      const L2 = ((B = C2.subject) == null ? void 0 : B.kind) === "property" ? C2.subject.property : ((V = C2.subject) == null ? void 0 : V.kind) === "asset" ? "background-image" : void 0, W = L2 === void 0 ? void 0 : e.get(L2);
      (W == null ? void 0 : W.origin.kind) !== "inherited" && o.push({
        kind: w,
        message: I2,
        node: n,
        ...C2,
        ...W === void 0 ? {} : ((X2 = t.locate) == null ? void 0 : X2.call(t, W.origin)) ?? {}
      });
    }, d = (w, I2 = s2(w)) => ({
      subject: { kind: "property", property: w, ...I2 === void 0 ? {} : { value: I2 } }
    });
    i["box-sizing"] = "border-box";
    const g = s2("box-shadow");
    if (g !== void 0) {
      const w = Ii(g);
      if (w !== null) i["box-shadow"] = w;
      else {
        const I2 = at(g).length > 1;
        a("unsupported-property", I2 ? "box-shadow: Unity 6.7 accepts one shadow only. The preview ignores this list." : "box-shadow: the preview needs two to four pixel lengths and an optional color.", {
          reason: "invalid-value",
          ...d("box-shadow")
        });
      }
    }
    const p = [
      "background-color",
      "color",
      "opacity",
      "visibility",
      "white-space",
      "text-overflow",
      "cursor",
      "font-size",
      "transform-origin"
    ];
    for (const w of p) {
      const I2 = s2(w);
      I2 !== void 0 && (i[w] = I2);
    }
    const c = de(s2("font-size") ?? "12px").length, h = t.fontPx ?? ((c == null ? void 0 : c.kind) === "px" || (c == null ? void 0 : c.kind) === "percent" ? c.value : 12);
    (c == null ? void 0 : c.kind) === "percent" && (i["font-size"] = `${h}px`);
    for (const w of ["letter-spacing", "word-spacing"]) {
      const I2 = de(s2(w) ?? "").length;
      (I2 == null ? void 0 : I2.kind) === "px" && (i[w] = `${I2.value * h / 100}px`);
    }
    const b2 = Ri(e);
    /^-?\d+$/.test(((y2 = s2("z-index")) == null ? void 0 : y2.trim()) ?? "") && (i["z-index"] = String(b2)), s2("display") === "none" && (i.display = "none"), s2("overflow") === "hidden" && (i.overflow = "hidden");
    for (const w of Si) {
      const I2 = s2(`border-${w}-width`);
      if (I2 !== void 0 && I2 !== "0") {
        const { length: W, problem: B } = de(I2);
        W === null || W.kind !== "px" ? B === void 0 && a(
          "unsupported-property",
          `border-${w}-width: "${I2}" is not a pixel length; ignored`,
          { reason: "invalid-value", ...d(`border-${w}-width`) }
        ) : (i[`border-${w}-width`] = `${W.value}px`, i[`border-${w}-style`] = "solid");
      }
      const C2 = s2(`border-${w}-color`);
      C2 !== void 0 && (i[`border-${w}-color`] = C2);
      const L2 = s2(`padding-${w}`);
      L2 !== void 0 && L2 !== "0" && (i[`padding-${w}`] = L2);
    }
    for (const w of [
      "top-left",
      "top-right",
      "bottom-right",
      "bottom-left"
    ]) {
      const I2 = s2(`border-${w}-radius`);
      I2 !== void 0 && (i[`border-${w}-radius`] = I2);
    }
    const x = s2("-unity-font-style");
    if (x !== void 0) {
      const w = $i[x];
      w === void 0 ? a("unsupported-property", `-unity-font-style: "${x}" ignored`, {
        reason: "invalid-value",
        ...d("-unity-font-style")
      }) : (i["font-weight"] = w.weight, i["font-style"] = w.style);
    }
    const _ = s2("-unity-text-align");
    if (_ !== void 0) {
      const [w, I2] = _.split("-"), C2 = Ti[w ?? ""], L2 = Ei[I2 ?? ""];
      C2 === void 0 || L2 === void 0 ? a("unsupported-property", `-unity-text-align: "${_}" ignored`, {
        reason: "invalid-value",
        ...d("-unity-text-align")
      }) : (i["align-items"] = C2, i["justify-content"] = L2);
    }
    const $2 = [], T2 = s2("translate");
    T2 !== void 0 && $2.push(`translate(${T2.replace(/\s+/, ", ")})`);
    const l = s2("rotate");
    l !== void 0 && $2.push(`rotate(${l})`);
    const m = s2("scale");
    m !== void 0 && $2.push(`scale(${m.replace(/\s+/, ", ")})`), $2.length > 0 && (i.transform = $2.join(" "));
    const f = s2("background-image"), u = f === void 0 ? null : Di(f);
    if (u !== null)
      u.kind === "linear" || u.kind === "radial" ? (i["background-image"] = u.css, i["background-origin"] = "border-box", i["background-repeat"] = "no-repeat", a("unsupported-property", u.kind === "linear" ? "background-image: linear-gradient() needs Unity 6.7+; 6000.0 and 6000.3 show their warning icon instead" : "background-image: radial-gradient() needs Unity 6.7+", {
        reason: "version-dependent",
        ...d("background-image")
      }), u.stops > 4 && a("unsupported-property", `background-image: ${u.stops} color stops; Unity 6.7 keeps the first four and drops the rest, and so does this preview`, {
        reason: "invalid-value",
        ...d("background-image")
      })) : u.kind === "unreadable" && a("unsupported-property", `background-image: "${f}" ignored; ${u.problem}`, {
        reason: "invalid-value",
        ...d("background-image")
      });
    else if (f !== void 0 && f !== "none") {
      const w = st(f);
      if (w === null)
        a("unsupported-property", `background-image: "${f}" is not an asset reference; Unity shows its warning icon instead`, {
          reason: "not-uss",
          ...d("background-image")
        });
      else {
        const { form: I2, path: C2 } = w, L2 = ((k2 = t.resolveAsset) == null ? void 0 : k2.call(t, C2, I2)) ?? null;
        if (r = an(L2), r === null)
          i["background-image"] = ln, L2 && typeof L2 != "string" && "ok" in L2 && !L2.ok ? a("unsupported-property", `background-image: "${C2}" (${L2.reason}: ${L2.detail})`, {
            reason: "not-rendered",
            ...d("background-image")
          }) : a("asset-unresolved", `background-image: "${C2}" was not resolved`, {
            subject: { kind: "asset", path: C2, form: I2 }
          });
        else {
          i["background-repeat"] = s2("background-repeat") ?? "no-repeat", i["background-position"] = s2("background-position") ?? "center";
          const W = s2("background-size"), B = s2("-unity-background-scale-mode") ?? _t, V = Se[B];
          V === void 0 && a(
            "unsupported-property",
            `-unity-background-scale-mode: "${B}" ignored; expected one of ${Object.keys(Se).join(", ")}`,
            { reason: "invalid-value", ...d("-unity-background-scale-mode", B) }
          ), i["background-size"] = W ?? V ?? Se[_t];
          const X2 = i["background-size"] === "100% 100%" ? r.stretchUrl ?? r.url : r.url;
          i["background-image"] = `url("${X2}")`;
        }
      }
    }
    return { declarations: i, warnings: o, ...r && { background: r } };
  }
  function zi(e, n, t, i, r) {
    const o = /* @__PURE__ */ new Map(), s2 = [], a = [];
    function d(c) {
      if (c.name.local !== "Image") return false;
      const h = c.name.prefix, b2 = h ? "xmlns:" + h : "xmlns";
      for (let x = a.length - 1; x >= 0; x--) {
        const _ = a[x].attributes.find(($2) => $2.name === b2);
        if (_) return re(_.value) === "UnityEngine.UIElements";
      }
      return !h || h === "ui";
    }
    function g(c, h) {
      var E2, M, F2;
      const b2 = (O) => c.attributes.find((N2) => N2.name === O), x = b2("source"), _ = x ? "source" : "--unity-image", $2 = x ? re(x.value).trim() : (E2 = h.get(_)) == null ? void 0 : E2.value.trim();
      if (!$2 || $2 === "none" || $2 === "initial") return;
      function T2(O) {
        var q;
        const N2 = b2(O), R2 = (q = h.get(O)) == null ? void 0 : q.origin;
        if (!N2) return R2 ? i(R2) : {};
        const D2 = N2.sourceDocument === void 0 ? c.sourceDocument : N2.sourceDocument;
        return { at: { in: "uxml", span: N2.span }, ...D2 != null && { sourceDocument: D2 } };
      }
      function l(O, N2, R2, D2 = false) {
        s2.push({
          kind: "unsupported-property",
          node: c.id,
          ...T2(O),
          message: O + ": " + N2,
          reason: D2 ? "invalid-value" : "not-rendered",
          subject: { kind: "property", property: O, affectsLayout: R2 }
        });
      }
      const m = x ? { form: "url", path: $2 } : st($2);
      if (!(m != null && m.path)) {
        l(_, "expected url() or resource()", true, true);
        return;
      }
      const { path: f, form: u } = m, y2 = (t == null ? void 0 : t(f, u)) ?? null, k2 = an(y2), w = (O) => {
        var N2;
        return ["auto", "initial"].includes(((N2 = h.get(O)) == null ? void 0 : N2.value) ?? "auto");
      }, I2 = w("width"), C2 = w("height"), L2 = (O) => O !== void 0 && Number.isFinite(O) && O > 0, W = !c.children.some((O) => !fe(O)) && (I2 && !L2(k2 == null ? void 0 : k2.width) || C2 && !L2(k2 == null ? void 0 : k2.height)), B = W && I2 !== C2 && !h.has("aspect-ratio") && L2(k2 == null ? void 0 : k2.aspectRatio) ? k2 == null ? void 0 : k2.aspectRatio : void 0, V = W && !B;
      y2 && typeof y2 == "object" && "ok" in y2 && !y2.ok ? l(_, f + " rejected (" + y2.reason + ": " + y2.detail + ")", V) : (k2 || s2.push({
        kind: "asset-unresolved",
        node: c.id,
        ...T2(_),
        message: _ + ': "' + f + '" was not resolved',
        subject: { kind: "asset", path: f, form: u }
      }), V && l(_, "intrinsic size unavailable; layout may differ", true));
      const X2 = b2("scale-mode"), ie = X2 ? re(X2.value).trim().replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase() : ((M = h.get("--unity-image-size")) == null ? void 0 : M.value) ?? "scale-to-fit";
      Object.hasOwn(Se, ie) || l(X2 ? "scale-mode" : "--unity-image-size", "unknown scale mode " + ie, false, true);
      const J = b2("tint-color"), oe = J ? re(J.value) : (F2 = h.get("--unity-image-tint-color")) == null ? void 0 : F2.value, v = Object.hasOwn(Se, ie) ? Se[ie] : "contain", S2 = { asset: k2, size: v, ...B && { ratio: B } };
      if (oe && !/^(white|#fff|#ffffff|#ffffffff)$/i.test(oe)) {
        const O = J ? "tint-color" : "--unity-image-tint-color", N2 = r.createElement("span").style;
        N2.color = oe, N2.color ? k2 != null && k2.whiteOnly ? S2.tint = oe : k2 && l(O, "requires a white image for preview", false) : l(O, "cannot apply this tint", false);
      }
      o.set(c.id, S2);
    }
    function p(c) {
      if (fe(c)) return;
      a.push(c);
      const h = n.get(c.id);
      h && d(c) && g(c, h);
      for (const b2 of c.children) p(b2);
      a.pop();
    }
    return p(e), { byNode: o, warnings: s2 };
  }
  var Et = "-unity-background-image-tint-color";
  function It(e, n) {
    const t = e.ownerDocument.createElement("div");
    return t.setAttribute("data-uxml-" + n, ""), t.style.cssText = "position:absolute;inset:0;pointer-events:none;border-radius:inherit", e.appendChild(t), t;
  }
  function Mt(e, n, t, i, r = "center", o = "no-repeat") {
    e.style.maskImage = n, e.style.maskSize = t, e.style.maskPosition = r, e.style.maskRepeat = o, e.style.backgroundColor = i;
  }
  function Ui(e, n, t, i) {
    var o, s2, a, d;
    let r = false;
    if (t && ((o = n.background) != null && o.whiteOnly)) {
      const g = It(e, "tint");
      Mt(g, e.style.backgroundImage, e.style.backgroundSize, t, e.style.backgroundPosition, e.style.backgroundRepeat), g.style.backgroundColor && g.style.maskImage ? (e.style.removeProperty("background-image"), r = true) : g.remove();
    }
    if (i) {
      const g = It(e, "image"), p = i.size === "100% 100%" ? ((s2 = i.asset) == null ? void 0 : s2.stretchUrl) ?? ((a = i.asset) == null ? void 0 : a.url) : (d = i.asset) == null ? void 0 : d.url, c = p ? 'url("' + p + '")' : ln;
      i.tint ? Mt(g, c, i.size, i.tint) : (g.style.backgroundImage = c, g.style.backgroundSize = i.size, g.style.backgroundPosition = "center", g.style.backgroundRepeat = "no-repeat");
    }
    return r;
  }
  var Pi = "data-uxml-node";
  var Bi = "data-uxml-part";
  var Wi = "data-uxml-part-owner";
  function Hi(e, n, t, i, r, o) {
    const s2 = [], a = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), g = (f) => JSON.stringify([f.sourceDocument, f.at]);
    function p(f) {
      const u = i.get(f.id), y2 = (k2) => {
        var C2;
        const w = ((C2 = u == null ? void 0 : u.get(k2)) == null ? void 0 : C2.value) ?? Ve[k2] ?? "0", { length: I2 } = de(w);
        return I2 !== null && I2.kind === "px" ? I2.value : 0;
      };
      return { left: y2("border-left-width"), top: y2("border-top-width") };
    }
    function c(f) {
      const u = (y2) => {
        var I2;
        const k2 = ((I2 = f.style.get(y2)) == null ? void 0 : I2.value) ?? Ve[y2] ?? "0", { length: w } = de(k2);
        return w !== null && w.kind === "px" ? w.value : 0;
      };
      return { left: u("border-left-width"), top: u("border-top-width") };
    }
    function h(f, u, y2) {
      var L2;
      const k2 = de(((L2 = y2.get("letter-spacing")) == null ? void 0 : L2.value) ?? "").length;
      if ((k2 == null ? void 0 : k2.kind) !== "px" || k2.value === 0) {
        f.textContent = u;
        return;
      }
      const w = T2(y2), I2 = [...u], C2 = I2.pop();
      for (const W of I2.join("").match(/ +|[^ ]+/g) ?? []) {
        const B = o.document.createElement("span");
        B.textContent = W, !w && W[0] === " " && (B.style.letterSpacing = "0px"), f.appendChild(B);
      }
      if (C2 !== void 0) {
        const W = o.document.createElement("span");
        W.textContent = C2, W.style.letterSpacing = "0px", f.appendChild(W);
      }
    }
    function b2(f, u, y2, k2) {
      var W, B;
      f.style.fontKerning = T2(y2) ? "none" : "normal";
      const w = (W = o.fonts) == null ? void 0 : W.get(y2), I2 = (w == null ? void 0 : w.faceInfo) ?? (w === void 0 ? $2(u) : Ke(o.document, w.family, (B = y2.get("-unity-font-style")) == null ? void 0 : B.value)), C2 = T2(y2) ? k2 * ((I2.lineHeight ?? I2.ascentLine - I2.descentLine) - (I2.ascentLine - I2.descentLine)) / I2.pointSize : 0;
      if (Math.abs(C2) >= 1e-5) {
        const V = [...u];
        for (const [X2, ie] of V.entries()) {
          const J = o.document.createElement("span");
          J.textContent = ie, J.style.position = "relative", J.style.top = `${-C2 / 2}px`, X2 === V.length - 1 && (J.style.letterSpacing = "0px"), f.appendChild(J);
        }
      } else h(f, u, y2);
      if (o.theme !== "runtime" || !ke.test(u)) return;
      f.style.wordBreak = "keep-all";
      const L2 = (V) => {
        for (const X2 of Array.from(V.childNodes)) {
          if (X2.nodeType !== 3) {
            L2(X2);
            continue;
          }
          const ie = (X2.textContent ?? "").split(ke);
          if (ie.length === 1) continue;
          const J = o.document.createDocumentFragment();
          ie.forEach((oe, v) => {
            v > 0 && J.appendChild(o.document.createElement("wbr")), J.appendChild(o.document.createTextNode(oe));
          }), V.replaceChild(J, X2);
        }
      };
      L2(f);
    }
    function x(f, u, y2, k2, w, I2 = false) {
      var M, F2, O, N2, R2, D2, q;
      f.style.setProperty("display", k2.declarations.display ?? "flex"), k2.declarations["align-items"] === void 0 && f.style.setProperty("align-items", "flex-start"), k2.declarations["justify-content"] === void 0 && f.style.setProperty("justify-content", "flex-start");
      const C2 = (M = o.fonts) == null ? void 0 : M.get(y2), L2 = (C2 == null ? void 0 : C2.faceInfo) ?? (C2 === void 0 ? $2(u) : Ke(o.document, C2.family, (F2 = y2.get("-unity-font-style")) == null ? void 0 : F2.value)), W = w * (L2.ascentLine - L2.descentLine) / L2.pointSize, B = ((O = y2.get("white-space")) == null ? void 0 : O.value) || "normal", X2 = (B === "nowrap" || B === "pre") && !u.includes(`
`) && C2 === void 0 ? W : w * it(L2) / L2.pointSize;
      f.style.fontFamily = Re(C2 == null ? void 0 : C2.family, L2), f.style.lineHeight = `${X2}px`, f.style.fontKerning = T2(y2) ? "none" : "normal", (B === "normal" || B === "pre-wrap") && (f.style.overflowWrap = "anywhere");
      const ie = T2(y2) && !I2 && (B === "normal" || B === "nowrap");
      ie && (u = u.replace(/\t/g, " "), u = u.split(`
`).map((H) => H.trimEnd()).join(`
`), f.style.whiteSpace = B === "nowrap" ? "pre" : "pre-wrap");
      const J = X2 - W, oe = ((N2 = y2.get("overflow")) == null ? void 0 : N2.value) === "hidden" && ((R2 = y2.get("text-overflow")) == null ? void 0 : R2.value) === "ellipsis", v = de(((D2 = y2.get("letter-spacing")) == null ? void 0 : D2.value) ?? "").length;
      if (!u.includes(`
`) && Math.abs(J) < 1e-5 && !oe && !((v == null ? void 0 : v.kind) === "px" && v.value !== 0) && !(o.theme === "runtime" && ke.test(u))) {
        b2(f, u, y2, w);
        return;
      }
      const S2 = o.document.createElement("div");
      S2.style.minWidth = "0", Math.abs(J) >= 1e-5 && (S2.style.marginBottom = `${-J}px`), oe && (S2.style.width = "100%", S2.style.overflow = "hidden", S2.style.textOverflow = "ellipsis", S2.style.whiteSpace = ie ? "pre" : "nowrap"), o.theme === "runtime" && ke.test(u) && (S2.style.wordBreak = "keep-all");
      const E2 = de(((q = y2.get("-unity-paragraph-spacing")) == null ? void 0 : q.value) ?? "").length;
      u.includes(`
`) ? (S2.style.width = "100%", u.split(`
`).forEach((H, P2, z) => {
        const Y2 = o.document.createElement("span");
        if (b2(Y2, H, y2, w), S2.append(...Array.from(Y2.childNodes)), H === "" && P2 === z.length - 1 && S2.appendChild(o.document.createElement("br")), P2 < z.length - 1) {
          const K = o.document.createElement("br");
          S2.appendChild(K);
          const G = o.document.createElement("span");
          if (G.textContent = `
`, G.style.display = "none", S2.appendChild(G), (E2 == null ? void 0 : E2.kind) === "px" && E2.value !== 0) {
            const A = o.document.createElement("div");
            A.style.height = `${E2.value * w / 100}px`, S2.appendChild(A);
          }
        }
      })) : b2(S2, u, y2, w), f.appendChild(S2);
    }
    function _(f, u) {
      var k2;
      const y2 = (k2 = f.get(u)) == null ? void 0 : k2.origin;
      return (y2 == null ? void 0 : y2.kind) === "rule" || (y2 == null ? void 0 : y2.kind) === "inline";
    }
    function $2(f) {
      return o.theme === "editor" ? _e : nn(f);
    }
    function T2(f) {
      var u;
      return ((u = f.get("-unity-text-generator")) == null ? void 0 : u.value) === "standard";
    }
    function l(f, u, y2, k2) {
      var M, F2, O, N2, R2, D2, q, H;
      const w = n.get(f.id);
      if (w === void 0) return null;
      const I2 = o.document.createElement("div");
      I2.setAttribute(Pi, String(f.id));
      const C2 = i.get(f.id) ?? /* @__PURE__ */ new Map(), L2 = qe(C2.get("font-size"), k2), W = Tt(C2, f.id, { ...o, fontPx: L2 });
      s2.push(...W.warnings);
      const B = u === null ? 0 : w.left - u.left - y2.left, V = u === null ? 0 : w.top - u.top - y2.top, X2 = {
        position: "absolute",
        left: `${B}px`,
        top: `${V}px`,
        width: `${w.width}px`,
        height: `${w.height}px`,
        margin: "0",
        ...W.declarations
      };
      for (const [P2, z] of Object.entries(X2))
        I2.style.setProperty(P2, z);
      const { spec: ie } = le(f), J = (M = f.attributes.find((P2) => P2.name === "text")) == null ? void 0 : M.value, oe = ie.hasText && J !== void 0 && J.length > 0, v = C2.get(Et);
      (F2 = W.background) != null && F2.url.startsWith("data:image/svg+xml") && ((O = C2.get("overflow")) == null ? void 0 : O.value) === "hidden" && f.children.some((P2) => !fe(P2)) && s2.push({
        kind: "unsupported-property",
        reason: "not-rendered",
        node: f.id,
        subject: { kind: "property", property: "overflow", affectsLayout: false },
        message: "The preview uses a box clip. A Unity vector background can clip children to its shape."
      });
      const S2 = Ui(I2, W, oe || v == null ? void 0 : v.value, (N2 = o.images) == null ? void 0 : N2.get(f.id));
      if (v && o.locate) {
        const P2 = o.locate(v.origin);
        if (P2.at) {
          const z = g(P2);
          d.set(z, S2 && d.get(z) !== false);
        }
      }
      const E2 = ["TextElement", "RepeatButton"].includes(f.name.local) && f.children.some((P2) => !fe(P2));
      if (oe && x(I2, re(J), C2, W, L2), !oe || E2) {
        let P2 = I2, z = w, Y2 = p(f), K = { el: P2, box: z, border: Y2 };
        const G = [];
        for (const A of t.get(f.id) ?? []) {
          const U = A.parent === null || A.parent === void 0 ? void 0 : G[A.parent];
          P2 = (U == null ? void 0 : U.el) ?? I2, z = (U == null ? void 0 : U.box) ?? w, Y2 = (U == null ? void 0 : U.border) ?? p(f);
          const j2 = o.document.createElement("div");
          j2.setAttribute(Bi, A.name), j2.setAttribute(Wi, String(f.id));
          const Q = qe(A.style.get("font-size"), L2), ee = Tt(A.style, f.id, { ...o, fontPx: Q });
          s2.push(...ee.warnings);
          const ue = {
            position: "absolute",
            left: `${A.box.left - z.left - Y2.left}px`,
            top: `${A.box.top - z.top - Y2.top}px`,
            width: `${A.box.width}px`,
            height: `${A.box.height}px`,
            margin: "0",
            ...ee.declarations
          };
          for (const [Z, ne] of Object.entries(ue))
            j2.style.setProperty(Z, ne);
          const ce = (R2 = o.fonts) == null ? void 0 : R2.get(A.style);
          if (ce !== void 0 && (j2.style.fontFamily = Re(ce.family)), o.theme === "editor" && f.name.local === "Toggle" && A.name === "unity-checkmark") {
            _(A.style, "background-color") || j2.style.setProperty("background-color", "#2a2a2a");
            const Z = ["top-left", "top-right", "bottom-left", "bottom-right"];
            Z.some((ne) => _(A.style, `border-${ne}-radius`)) || (j2.style.borderRadius = "2px");
            for (const ne of Z) {
              const pe = `border-${ne}-radius`;
              _(A.style, pe) || j2.style.setProperty(pe, "2px");
            }
            j2.style.setProperty("box-shadow", "inset 0 1px 0 0 #0d0d0d, inset 1px 0 0 0 #212121, inset -1px 0 0 0 #212121, inset 0 -1px 0 0 #212121");
          }
          if (f.name.local === "Toggle" && A.name === "unity-checkmark" && (((D2 = o.checkedNodes) == null ? void 0 : D2.has(f.id)) ?? f.attributes.some((Z) => Z.name === "value" && me(Z.value) === true))) {
            const Z = o.document.createElementNS("http://www.w3.org/2000/svg", "svg");
            Z.setAttribute("viewBox", "0 0 24 24"), Z.setAttribute("width", "100%"), Z.setAttribute("height", "100%"), Z.style.display = "block";
            const ne = o.document.createElementNS("http://www.w3.org/2000/svg", "path");
            ne.setAttribute("d", "M5 12 L10 17 L19 6"), ne.setAttribute("fill", "none"), ne.setAttribute("stroke", _(A.style, "-unity-background-image-tint-color") ? A.style.get("-unity-background-image-tint-color").value : o.theme === "editor" ? "#eeeeee" : ((q = A.style.get("-unity-background-image-tint-color")) == null ? void 0 : q.value) ?? "#323232"), ne.setAttribute("stroke-width", "2.5"), ne.setAttribute("stroke-linecap", "round"), ne.setAttribute("stroke-linejoin", "round"), Z.appendChild(ne), j2.appendChild(Z);
          }
          P2.appendChild(j2), G.push({ el: j2, box: A.box, border: c(A) }), A.text !== void 0 ? (x(
            j2,
            A.text,
            A.style,
            ee,
            Q,
            A.name === "unity-text-element--inner-input-field-component"
          ), A.name === "unity-text-element--inner-input-field-component" && (j2.style.whiteSpace = ((H = A.style.get("white-space")) == null ? void 0 : H.value) === "normal" ? "pre-wrap" : "pre")) : (P2 = j2, z = A.box, Y2 = c(A), ie.fileChildrenHost !== "owner" && (K = { el: P2, box: z, border: Y2 }));
        }
        P2 = K.el, z = K.box, Y2 = K.border;
        for (const A of f.children) {
          const U = l(A, z, Y2, L2);
          U !== null && P2.appendChild(U);
        }
      }
      return a.set(f.id, I2), I2;
    }
    r.replaceChildren();
    const m = l(e, null, { left: 0, top: 0 }, 12);
    return m !== null && (m.style.setProperty("position", "relative"), m.style.setProperty("isolation", "isolate"), r.appendChild(m)), { warnings: s2, elements: a, appliedTint: (f) => {
      var u;
      return f.reason === "not-rendered" && ((u = f.subject) == null ? void 0 : u.kind) === "property" && f.subject.property === Et && d.get(g(f)) === true;
    } };
  }
  var At = /[A-Za-z0-9_-]/;
  function $e(e) {
    return e === " " || e === "	" || e === `
` || e === "\r" || e === "\f";
  }
  function Ye(e, n, t) {
    let i = n, r = 0;
    for (; i < e.length; ) {
      const o = e[i];
      if (o === '"' || o === "'") {
        const s2 = e.indexOf(o, i + 1);
        i = s2 < 0 ? e.length : s2 + 1;
        continue;
      }
      if (o === "/" && e[i + 1] === "*") {
        const s2 = e.indexOf("*/", i + 2);
        i = s2 < 0 ? e.length : s2 + 2;
        continue;
      }
      if (o === "(" || o === "[")
        r++;
      else if (o === ")" || o === "]")
        r > 0 && r--;
      else if (r === 0 && t.includes(o))
        return i;
      i++;
    }
    return e.length;
  }
  function un(e, n, t) {
    let i = n, r = t;
    for (; i < r && $e(e[i]); ) i++;
    for (; r > i && $e(e[r - 1]); ) r--;
    return { start: i, end: r };
  }
  function cn(e, n, t, i) {
    const r = [];
    let o = n;
    for (; o < t; ) {
      for (; o < t && ($e(e[o]) || e.startsWith("/*", o)); )
        if (e.startsWith("/*", o)) {
          const p = e.indexOf("*/", o + 2);
          o = p < 0 ? t : p + 2;
        } else
          o++;
      if (o >= t) break;
      if (e[o] === ";") {
        o++;
        continue;
      }
      const s2 = o, a = Ye(e, s2, ":;}");
      if (a >= t || e[a] !== ":") {
        const p = Math.min(a, t);
        i == null || i("declaration without a value", s2, p), o = p + 1;
        continue;
      }
      const d = Math.min(Ye(e, a + 1, ";}"), t), g = un(e, a + 1, d);
      r.push({
        property: e.slice(s2, a).trim(),
        value: e.slice(g.start, g.end),
        span: { start: s2, end: g.end },
        dirty: false
      }), o = d + 1;
    }
    return r;
  }
  function Gi(e) {
    const n = e.span.end - 1 - e.value.length;
    return n < e.span.start ? null : n;
  }
  function lt(e, n = null, t = 0) {
    const i = [], r = [];
    let o = 0;
    function s2(l, m, f) {
      i.push({
        kind: "malformed",
        message: l,
        at: { in: "uss", sheet: t, span: { start: m, end: f } }
      });
    }
    function a() {
      for (; ; ) {
        for (; $e(e[o]); ) o++;
        if (e.startsWith("/*", o)) {
          const l = e.indexOf("*/", o + 2);
          o = l < 0 ? e.length : l + 2;
          continue;
        }
        return;
      }
    }
    const d = (l, m) => Ye(e, l, m), g = (l, m) => un(e, l, m);
    function p(l) {
      let m = l + 1, f = 1;
      for (; m < e.length; ) {
        const u = e[m];
        if (u === '"' || u === "'") {
          const y2 = e.indexOf(u, m + 1);
          m = y2 < 0 ? e.length : y2 + 1;
          continue;
        }
        if (u === "/" && e[m + 1] === "*") {
          const y2 = e.indexOf("*/", m + 2);
          m = y2 < 0 ? e.length : y2 + 2;
          continue;
        }
        if (u === "{") f++;
        else if (u === "}" && --f === 0) return m + 1;
        m++;
      }
      return e.length;
    }
    function c(l) {
      let m = l;
      for (; m < e.length && At.test(e[m]); ) m++;
      return m;
    }
    function h(l) {
      const m = e[l], f = m === "(" ? ")" : "]";
      let u = l + 1, y2 = 1;
      for (; u < e.length; ) {
        const k2 = e[u];
        if (k2 === '"' || k2 === "'") {
          const w = e.indexOf(k2, u + 1);
          u = w < 0 ? e.length : w + 1;
          continue;
        }
        if (k2 === m) y2++;
        else if (k2 === f && --y2 === 0) return u + 1;
        u++;
      }
      return e.length;
    }
    function b2(l, m) {
      const f = [];
      let u = l;
      for (; u < m; ) {
        const y2 = e[u];
        if ($e(y2) || y2 === ">" || y2 === "+" || y2 === "~" || y2 === ",") break;
        if (y2 === "*")
          f.push({ kind: "universal" }), u++;
        else if (y2 === "." || y2 === "#") {
          const k2 = c(u + 1);
          f.push(
            y2 === "." ? { kind: "class", name: e.slice(u + 1, k2) } : { kind: "name", name: e.slice(u + 1, k2) }
          ), u = k2;
        } else if (y2 === "[") {
          const k2 = Math.min(h(u), m);
          f.push({ kind: "unknown", text: e.slice(u, k2) }), u = k2;
        } else if (y2 === ":")
          if (e[u + 1] === ":") {
            const k2 = c(u + 2);
            f.push({ kind: "unknown", text: e.slice(u, k2) }), u = k2;
          } else {
            const k2 = c(u + 1);
            if (e[k2] === "(") {
              const w = Math.min(h(k2), m);
              f.push({ kind: "unknown", text: e.slice(u, w) }), u = w;
            } else
              f.push({ kind: "pseudo", name: e.slice(u + 1, k2) }), u = k2;
          }
        else if (At.test(y2)) {
          const k2 = c(u);
          f.push({ kind: "type", name: e.slice(u, k2) }), u = k2;
        } else
          f.push({ kind: "unknown", text: y2 }), u++;
      }
      return { simple: f, next: u };
    }
    function x(l, m) {
      const f = g(l, m), u = [];
      let y2 = "descendant", k2 = null, w = f.start;
      for (; w < f.end; ) {
        const I2 = e[w];
        if ($e(I2)) {
          w++;
          continue;
        }
        if (I2 === ">") {
          y2 = "child", w++;
          continue;
        }
        if (I2 === "+" || I2 === "~") {
          k2 = I2, w++;
          continue;
        }
        const { simple: C2, next: L2 } = b2(w, f.end);
        if (L2 === w) {
          w++;
          continue;
        }
        k2 !== null && (C2.unshift({ kind: "unknown", text: k2 }), k2 = null), u.push({ combinator: y2, simple: C2 }), y2 = "descendant", w = L2;
      }
      return { parts: u, span: f };
    }
    function _(l, m) {
      const f = [];
      let u = l;
      for (; ; ) {
        const y2 = Math.min(d(u, ","), m);
        if (f.push(x(u, y2)), y2 >= m) break;
        u = y2 + 1;
      }
      return f;
    }
    function $2() {
      const l = o, m = c(o + 1), f = e.slice(o + 1, m), u = d(m, "{;");
      if (u < e.length && e[u] === "{") {
        const k2 = p(u);
        return o = k2, { kind: "unknown", span: { start: l, end: k2 } };
      }
      const y2 = u < e.length ? u + 1 : e.length;
      if (o = y2, f === "import") {
        const k2 = e.slice(m, y2), w = /["']([^"']*)["']/.exec(k2);
        return w === null ? (s2("@import without a quoted path", l, y2), { kind: "unknown", span: { start: l, end: y2 } }) : { kind: "import", url: w[1], span: { start: l, end: y2 } };
      }
      return { kind: "unknown", span: { start: l, end: y2 } };
    }
    function T2() {
      const l = o, m = d(l, "{");
      if (m >= e.length)
        return s2("rule without a block", l, e.length), o = e.length, { kind: "unknown", span: { start: l, end: e.length } };
      const f = g(l, m), u = p(m);
      (u > e.length || e[u - 1] !== "}") && s2("unterminated rule block", l, u);
      const y2 = {
        selectors: _(f.start, f.end),
        declarations: cn(e, m + 1, u - 1, s2),
        span: { start: f.start, end: u },
        selectorSpan: f,
        selectorDirty: false,
        declarationsDirty: false
      };
      return o = u, { kind: "rule", rule: y2 };
    }
    for (; a(), !(o >= e.length); )
      r.push(e[o] === "@" ? $2() : T2());
    return { sheet: { source: e, origin: n, items: r }, warnings: i };
  }
  function Vi(e, n, t) {
    switch (e.kind) {
      case "universal":
        return true;
      case "type":
        return t.typeNameOf(n) === e.name;
      case "class":
        return t.classesOf(n).includes(e.name);
      case "name":
        return t.idOf(n) === e.name;
      case "pseudo":
        return e.name === "selected" ? t.statesOf(n).has("checked") : e.name === "root" ? t.isRoot(n) : t.statesOf(n).has(e.name);
      case "unknown":
        return false;
    }
  }
  function qi(e, n, t) {
    return e.simple.every((i) => Vi(i, n, t));
  }
  function Je(e, n, t, i) {
    if (!qi(e[n], t, i)) return false;
    if (n === 0) return true;
    const r = i.parentOf(t);
    if (e[n].combinator === "child")
      return r !== null && Je(e, n - 1, r, i);
    for (let o = r; o !== null; o = i.parentOf(o))
      if (Je(e, n - 1, o, i)) return true;
    return false;
  }
  function Xe(e, n, t) {
    return e.parts.length === 0 ? false : Je(e.parts, e.parts.length - 1, n, t);
  }
  function dn(e) {
    const n = [];
    for (const t of e.parts)
      for (const i of t.simple) {
        if (i.kind !== "pseudo" || i.name === "root") continue;
        const r = i.name === "selected" ? "checked" : i.name;
        n.includes(r) || n.push(r);
      }
    return n;
  }
  function Ki(e) {
    const n = [];
    for (const t of e)
      for (const i of t.parts)
        for (const r of i.simple) {
          if (r.kind !== "name" && r.kind !== "class" || !r.name.startsWith("unity-")) continue;
          const o = r.kind === "name" ? `#${r.name}` : `.${r.name}`;
          n.includes(o) || n.push(o);
        }
    return n;
  }
  function fn(e) {
    for (const n of e)
      for (const t of n.parts)
        for (const i of t.simple)
          if (i.kind === "unknown") return i.text;
    return null;
  }
  function Yi(e) {
    const n = /* @__PURE__ */ new Map([[e, null]]), t = [e];
    for (; t.length > 0; ) {
      const i = t.pop();
      for (const r of i.children)
        n.set(r, i), t.push(r);
    }
    return n;
  }
  function Ji(e) {
    let n = 0, t = 0, i = 0;
    for (const r of e.parts)
      for (const o of r.simple)
        switch (o.kind) {
          case "name":
            n++;
            break;
          case "class":
          case "pseudo":
            t++;
            break;
          case "type":
            i++;
            break;
        }
    return [n, t, i];
  }
  function pn(e, n) {
    return e[0] - n[0] || e[1] - n[1] || e[2] - n[2];
  }
  var Xi = [Number.MAX_SAFE_INTEGER, 0, 0];
  var Zi = {
    editor: Ot("editor"),
    runtime: Ot("runtime")
  };
  function Ot(e) {
    return lt(zt[e], null, -1).sheet.items.flatMap(
      (n, t) => n.kind === "rule" ? [{ rule: n.rule, sheet: -1, item: t, builtin: true }] : []
    );
  }
  function Qi(e, n) {
    return zt[n].slice(e.selectorSpan.start, e.selectorSpan.end).trim();
  }
  function er(e, n, t, i) {
    var c;
    const r = (t == null ? void 0 : t.activeStates) ?? /* @__PURE__ */ new Set(), o = Object.entries((t == null ? void 0 : t.states) ?? {}), s2 = [];
    for (const [h, b2] of o) {
      const x = /[{};]/.test(h) ? [] : lt(`${h} {}`, null, -1).sheet.items, _ = x.length === 1 && ((c = x[0]) == null ? void 0 : c.kind) === "rule" ? x[0] : void 0, $2 = _ === void 0 ? h : fn(_.rule.selectors);
      if (_ === void 0 || $2 !== null) {
        i.push({
          kind: "unsupported-selector",
          message: `states key "${h}" is not a usable USS selector; it is ignored`,
          reason: "not-uss",
          subject: { kind: "states-key", key: h }
        });
        continue;
      }
      const T2 = _.rule.selectors, l = (m) => T2.some((f) => Xe(f, { kind: "element", node: m }, n)) || m.children.some(l);
      if (!l(e.root)) {
        const m = T2.some((f) => dn(f).some((u) => ve.includes(u)));
        i.push({
          kind: "unsupported-selector",
          reason: "invalid-value",
          message: `states key "${h}" matches no element` + (m ? ": keys are matched before any state is applied, so a state in the key never matches" : ""),
          subject: { kind: "states-key", key: h, problem: m ? "state-in-key" : "matches-nothing" }
        });
      }
      for (const m of new Set(b2))
        ve.includes(m) || i.push({
          kind: "unsupported-selector",
          reason: "invalid-value",
          message: `states key "${h}" lists unknown state "${m}"; Unity sets no such state`,
          subject: { kind: "states-key", key: h, problem: "unknown-state", state: m }
        });
      s2.push({ selectors: T2, states: b2.filter((m) => ve.includes(m)) });
    }
    const a = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = (h) => h.attributes.some((b2) => b2.name === "enabled" && me(b2.value) === false), p = (h, b2) => {
      const x = b2 || g(h), _ = new Set([...r].filter(($2) => ve.includes($2)));
      x && d.add(h), x ? _.add("disabled") : _.add("enabled");
      for (const $2 of s2)
        if ($2.selectors.some((T2) => Xe(T2, { kind: "element", node: h }, n)))
          for (const T2 of $2.states) _.add(T2);
      _.has("disabled") && _.delete("enabled"), (h.name.local === "Toggle" || h.name.local === "RadioButton") && h.attributes.some(($2) => $2.name === "value" && me($2.value) === true) && _.add("checked"), a.set(h, _);
      for (const $2 of h.children) p($2, x);
    };
    return p(e.root, false), { states: a, disabledSubtree: d };
  }
  function tr(e, n) {
    const t = [], i = /* @__PURE__ */ new Map();
    e.sheets.forEach((a, d) => {
      a.origin !== null && !i.has(a.origin) && i.set(a.origin, d);
    }), t.push(...Zi[n]);
    const r = /* @__PURE__ */ new Map(), o = (a, d) => {
      const g = r.get(d) ?? /* @__PURE__ */ new Set();
      if (g.has(a)) return;
      g.add(a), r.set(d, g);
      const p = e.sheets[a];
      p !== void 0 && p.items.forEach((c, h) => {
        if (c.kind === "rule")
          t.push({ rule: c.rule, sheet: a, item: h, scope: d });
        else if (c.kind === "import") {
          const b2 = c.resolvedSheet ?? i.get(c.url);
          b2 !== void 0 && o(b2, d);
        }
      });
    }, s2 = e.styleRoots ?? (e.sheets.length === 0 ? [] : [{ sheet: 0, scope: e.root.id }]);
    for (const a of s2) o(a.sheet, a.scope);
    return t;
  }
  function nr(e, n, t) {
    let i = e;
    for (; i !== null; ) {
      if (i.kind === "element" && i.node.id === n) return true;
      i = t.parentOf(i);
    }
    return false;
  }
  function ir(e) {
    return e.selectors.some(
      (n) => n.parts.some((t) => t.simple.some((i) => i.kind === "pseudo" && i.name === "root"))
    );
  }
  function Ce(e, n) {
    var i;
    const t = n.rule.selectorSpan;
    return ((i = e.sheets[n.sheet]) == null ? void 0 : i.source.slice(t.start, t.end)) ?? "";
  }
  function ge(e, n) {
    const t = e.sheets[n], i = e.sheets.find((r) => r.items.some((o) => o.kind === "import" && o.resolvedSheet === n));
    return { url: (t == null ? void 0 : t.origin) ?? null, from: (t == null ? void 0 : t.sourceDocumentFrom) ?? (i == null ? void 0 : i.origin) ?? null };
  }
  function xe(e, n) {
    var i;
    const t = (i = e.sheets[n]) == null ? void 0 : i.origin;
    return typeof t == "string" ? { sourceDocument: t } : {};
  }
  function hn(e, n) {
    const t = (n == null ? void 0 : n.theme) ?? Fe, i = Yi(e.root), r = [], o = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ new Set(), a = (l) => {
      var f;
      const m = (f = l.attributes.find((u) => u.name === "class")) == null ? void 0 : f.value;
      return m === void 0 ? [] : m.split(/\s+/).filter((u) => u.length > 0);
    }, d = (l, m) => {
      var f;
      return (f = l.attributes.find((u) => u.name === m)) == null ? void 0 : f.value;
    }, g = {
      /**
       * The rule the measurement forced.
       *
       * An element from the file gets its *file* parent, even when its layout
       * parent is a part — `#Grid > .slot` reaches a slot inside a ScrollView in
       * Unity, so parts are transparent here. Parts themselves follow the real
       * physical hierarchy through partParentIndex, with roots inside their owner.
       * That is the hierarchy the dumps show, so descendant selectors like
       * `.panel #unity-content-viewport` behave as they do in Unity.
       */
      parentOf: (l) => {
        if (l.kind === "element") {
          const u = i.get(l.node) ?? null;
          return u === null ? null : { kind: "element", node: u };
        }
        const m = le(l.owner).spec.parts, f = Qe(m, l.depth);
        return f === null ? { kind: "element", node: l.owner } : { kind: "part", owner: l.owner, name: m[f].name, depth: f };
      },
      isRoot: (l) => l.kind === "element" && l.node === e.root,
      // Wrapper type remains the existing inference (part-type-selector);
      // c07-GroupBox dumps measure the leading part as an unnamed Label.
      typeNameOf: (l) => {
        var m, f;
        return l.kind === "element" ? l.node.name.local : ((m = le(l.owner).spec.parts[l.depth]) == null ? void 0 : m.typeName) ?? (((f = le(l.owner).spec.parts[l.depth]) == null ? void 0 : f.kind) === "leading-text" ? "Label" : "VisualElement");
      },
      idOf: (l) => {
        var m, f;
        return l.kind === "element" ? d(l.node, "name") : ((m = le(l.owner).spec.parts[l.depth]) == null ? void 0 : m.kind) === "leading-text" || (f = le(l.owner).spec.parts[l.depth]) != null && f.unnamed ? void 0 : l.name;
      },
      // Implicit classes are as real as written ones for matching: in Unity the
      // element genuinely carries them, which is why `.unity-button` in author USS
      // hits a plain `<ui:Button />`. Leading Label classes are measured in c07-GroupBox.
      classesOf: (l) => {
        var m;
        return l.kind === "element" ? [...a(l.node), ...Fn(l.node)] : ((m = le(l.owner).spec.parts[l.depth]) == null ? void 0 : m.classes) ?? [];
      }
    }, p = { ...g, statesOf: () => s2 }, { states: c, disabledSubtree: h } = er(e, p, n, r), b2 = /* @__PURE__ */ new Set();
    for (const l of (n == null ? void 0 : n.activeStates) ?? [])
      ve.includes(l) ? b2.add(l) : r.push({
        kind: "malformed",
        reason: "invalid-value",
        message: `Unknown state '${l}' in activeStates; it is ignored. Accepted: ${ve.join(", ")}.`
      });
    const x = {
      ...g,
      // e-{toggle,radio,disabled}.json (6000.3.25f1, both themes): forced
      // states belong only to the matched element. SetEnabled disables all parts;
      // the value's Checked bit belongs only to the control and its input.
      statesOf: (l) => {
        var u, y2;
        if (l.kind === "element") return c.get(l.node) ?? s2;
        const m = /* @__PURE__ */ new Set([h.has(l.owner) ? "disabled" : "enabled"]);
        for (const k2 of b2) m.add(k2);
        m.has("disabled") && m.delete("enabled");
        const f = le(l.owner).spec.parts[l.depth];
        return (l.owner.name.local === "Toggle" || l.owner.name.local === "RadioButton") && ((u = f == null ? void 0 : f.classes) != null && u.includes(l.owner.name.local === "Toggle" ? "unity-toggle__input" : "unity-radio-button__input")) && ((y2 = c.get(l.owner)) != null && y2.has("checked")) && m.add("checked"), m;
      }
    }, _ = [];
    let $2 = false;
    for (const l of tr(e, t)) {
      if (l.builtin === true) {
        _.push(l);
        continue;
      }
      const m = fn(l.rule.selectors);
      if (m !== null) {
        r.push({
          kind: "unsupported-selector",
          message: `"${m}": the whole rule is ignored`,
          at: { in: "uss", sheet: l.sheet, ...ge(e, l.sheet), span: l.rule.selectorSpan },
          reason: "not-uss",
          subject: { kind: "selector", selector: Ce(e, l), fragment: m },
          ...xe(e, l.sheet)
        });
        continue;
      }
      !$2 && ir(l.rule) && ($2 = true, r.push({
        // USS :root means something else than CSS :root, and this preview does what
        // Unity does. Kept as a warning so an author porting CSS is told. It was
        // `version-dependent` until 0.9.0 (U2, decision 2026-12-13).
        kind: "uss-differs-from-css",
        message: ":root matched the element this stylesheet is attached to \u2014 the document root, or the TemplateContainer of a template",
        at: { in: "uss", sheet: l.sheet, ...ge(e, l.sheet), span: l.rule.selectorSpan },
        reason: "matches-unity",
        subject: { kind: "selector", selector: Ce(e, l), fragment: ":root" },
        ...xe(e, l.sheet)
      })), _.push(l);
    }
    const T2 = /* @__PURE__ */ new Set();
    for (const l of _) {
      if (l.builtin === true) continue;
      const m = `${l.sheet}:${l.item}`;
      if (T2.has(m)) continue;
      T2.add(m);
      const f = /* @__PURE__ */ new Set();
      for (const u of l.rule.selectors)
        for (const y2 of u.parts)
          for (const k2 of y2.simple)
            k2.kind !== "pseudo" || k2.name === "root" || ve.includes(k2.name) || f.add(k2.name);
      for (const u of f)
        r.push({
          kind: "unsupported-selector",
          message: u === "selected" ? `":selected": not in Unity's documented pseudo-classes; Unity 6.7 matches it like :checked, and so does this preview` : `":${u}": never matches; Unity sets no such state`,
          at: { in: "uss", sheet: l.sheet, ...ge(e, l.sheet), span: l.rule.selectorSpan },
          ...xe(e, l.sheet),
          reason: "not-uss",
          subject: { kind: "selector", selector: Ce(e, l), fragment: `:${u}` }
        });
      for (const u of l.rule.declarations) {
        const y2 = sn(u.property, u.value);
        if (y2 === null) continue;
        const k2 = {
          kind: "unsupported-property",
          ...y2,
          at: { in: "uss", sheet: l.sheet, ...ge(e, l.sheet), span: u.span },
          ...xe(e, l.sheet)
        };
        r.push(k2), o.set(k2, `${l.sheet}:${l.item}`);
      }
    }
    return e.sheets.forEach((l, m) => {
      var f;
      for (const u of l.items) {
        if (u.kind !== "unknown") continue;
        const y2 = (f = /^@([A-Za-z][\w-]*)/.exec(l.source.slice(u.span.start, u.span.end))) == null ? void 0 : f[1];
        y2 === void 0 || y2 === "import" || r.push({
          kind: "unsupported-selector",
          message: `@${y2}: block ignored`,
          at: { in: "uss", sheet: m, ...ge(e, m), span: u.span },
          ...xe(e, m),
          reason: "not-uss",
          subject: { kind: "at-rule", name: y2 }
        });
      }
    }), { theme: t, ctx: x, usable: _, warnings: r, declarationWarnings: o };
  }
  function ut(e, n) {
    const t = n.attributes.find((r) => r.name === "style");
    if (t === void 0) return [];
    const i = Gi(t);
    return i === null ? [] : cn(e.source, i, i + t.value.length);
  }
  function rr(e, n) {
    let t = null;
    const i = (r, o) => {
      var s2;
      typeof r.sourceDocument != "string" && o.set(((s2 = r.derived) == null ? void 0 : s2.instance) ?? r.id, r);
      for (const a of r.children) i(a, o);
      return o;
    };
    return (r) => {
      var o;
      if (r.kind === "rule") {
        const s2 = (o = e.sheets[r.sheet]) == null ? void 0 : o.items[r.item], a = (s2 == null ? void 0 : s2.kind) === "rule" ? s2.rule.declarations[r.declIndex] : void 0;
        return a === void 0 ? {} : { nodes: [...n.get(`${r.sheet}:${r.item}`) ?? []], at: { in: "uss", sheet: r.sheet, ...ge(e, r.sheet), span: a.span }, ...xe(e, r.sheet) };
      }
      if (r.kind === "inline") {
        if (typeof r.sourceDocument == "string") return { sourceDocument: r.sourceDocument };
        t ?? (t = i(e.root, /* @__PURE__ */ new Map()));
        const s2 = t.get(r.node), a = s2 === void 0 ? void 0 : ut(e, s2)[r.declIndex];
        return a === void 0 ? {} : { at: { in: "uxml", span: a.span } };
      }
      return {};
    };
  }
  function mn(e, n, t, i, r) {
    const o = [];
    let s2 = 0;
    const a = (d, g, p, c, h, b2) => {
      o.push({
        property: d,
        value: g,
        origin: p,
        rank: c,
        specificity: h,
        order: s2++,
        winner: false,
        ...b2 === void 0 ? {} : { shorthand: b2 }
      });
    };
    if (n.kind === "part") {
      const d = le(n.owner).spec.parts[n.depth];
      for (const [g, p] of Object.entries((d == null ? void 0 : d.style) ?? {}))
        for (const [c, h] of ot(g, p))
          a(
            c,
            h,
            {
              kind: "builtin-theme",
              selector: `#${n.name}`,
              property: c,
              unityVersion: ht[t.theme]
            },
            0,
            [0, 0, 0]
          );
    }
    for (const d of t.usable) {
      if (d.scope !== void 0 && !nr(n, d.scope, t.ctx)) continue;
      const g = d.scope === void 0 ? t.ctx : {
        ...t.ctx,
        // Unity USS :root names the element this particular stylesheet is
        // attached to. Template sheets are attached to each generated
        // TemplateContainer, not to the entry document root.
        isRoot: (h) => h.kind === "element" && h.node.id === d.scope
      };
      let p = null, c = [];
      for (const h of d.rule.selectors) {
        if (!Xe(h, n, g)) continue;
        const b2 = Ji(h);
        (p === null || pn(b2, p) > 0) && (p = b2, c = dn(h));
      }
      if (p !== null) {
        if (i == null || i.add(d), r !== void 0 && n.kind === "element" && d.builtin !== true) {
          const h = `${d.sheet}:${d.item}`, b2 = r.get(h) ?? [];
          b2.includes(n.node.id) || b2.push(n.node.id), r.set(h, b2);
        }
        d.rule.declarations.forEach((h, b2) => {
          var x, _, $2;
          for (const [T2, l, m] of kt(h.property, h.value)) {
            const f = d.builtin === true ? {
              kind: "builtin-theme",
              selector: Qi(d.rule, t.theme),
              property: T2,
              unityVersion: t.theme === "runtime" && T2 === "-unity-text-generator" ? Mn : ht[t.theme]
            } : {
              kind: "rule",
              sheet: d.sheet,
              item: d.item,
              declIndex: b2,
              ...((x = e.sheets[d.sheet]) == null ? void 0 : x.origin) === null || ((_ = e.sheets[d.sheet]) == null ? void 0 : _.origin) === void 0 ? {} : { sourceDocument: e.sheets[d.sheet].origin },
              ...(($2 = e.sheets[d.sheet]) == null ? void 0 : $2.sourceDocumentFrom) === void 0 ? {} : { sourceDocumentFrom: e.sheets[d.sheet].sourceDocumentFrom },
              // Omitted rather than set to [] when unconditional, so the
              // common case stays the shape it has always been.
              ...c.length > 0 ? { states: c } : {}
            };
            a(T2, l, f, d.builtin === true ? 0 : 1, p, m);
          }
        });
      }
    }
    if (n.kind === "element") {
      const d = n.node;
      ut(e, d).forEach((g, p) => {
        var c;
        for (const [h, b2, x] of kt(g.property, g.value))
          a(
            h,
            b2,
            {
              kind: "inline",
              node: ((c = d.derived) == null ? void 0 : c.instance) ?? d.sourceNode ?? d.id,
              declIndex: p,
              ...typeof d.sourceDocument == "string" ? { sourceDocument: d.sourceDocument } : {},
              ...d.sourceDocumentFrom === void 0 ? {} : { sourceDocumentFrom: d.sourceDocumentFrom }
            },
            1,
            Xi,
            x
          );
      });
    }
    return o;
  }
  function gn(e) {
    const n = /* @__PURE__ */ new Map();
    for (const t of e) {
      const i = n.get(t.property);
      if (i === void 0) {
        n.set(t.property, t);
        continue;
      }
      if (t.rank !== i.rank) {
        t.rank > i.rank && n.set(t.property, t);
        continue;
      }
      const r = pn(t.specificity, i.specificity);
      (r > 0 || r === 0 && t.order > i.order) && n.set(t.property, t);
    }
    for (const t of n.values()) t.winner = true;
    return n;
  }
  var or = /var\(\s*(--[^,)\s]+)\s*(?:,([^)]*))?\)/;
  function Ze(e, n, t = /* @__PURE__ */ new Set()) {
    var r;
    let i = e;
    for (let o = 0; o < 32; o++) {
      const s2 = or.exec(i);
      if (s2 === null) return i;
      const a = s2[1], d = (r = s2[2]) == null ? void 0 : r.trim();
      if (t.has(a)) return null;
      const g = /* @__PURE__ */ new Set([...t, a]), p = n.get(a), c = p !== void 0 ? Ze(p, n, g) : d !== void 0 && d.length > 0 ? Ze(d, n, g) : null;
      if (c === null) return null;
      i = i.slice(0, s2.index) + c + i.slice(s2.index + s2[0].length);
    }
    return null;
  }
  function sr(e, n) {
    const t = hn(e, n), i = [...t.warnings], r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s2 = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), d = (x, _, $2) => {
      var y2;
      const T2 = mn(e, x, t, s2, a), l = gn(T2), m = /* @__PURE__ */ new Map();
      for (const [k2, w] of _)
        k2.startsWith("--") && m.set(k2, w.value);
      for (const [k2, w] of l)
        k2.startsWith("--") && m.set(k2, w.value);
      const f = /* @__PURE__ */ new Map();
      for (const [k2, w] of _) f.set(k2, w);
      for (const [k2, w] of l) {
        const I2 = Ze(w.value, m);
        if (I2 === null) {
          i.push({
            kind: "unsupported-property",
            message: `${k2}: var() reference could not be resolved; declaration dropped`,
            node: $2,
            reason: "invalid-value",
            subject: { kind: "property", property: k2, value: w.value }
          });
          continue;
        }
        const C2 = w.shorthand === void 0 ? I2 : ((y2 = ot(w.shorthand, I2).find(([L2]) => L2 === k2)) == null ? void 0 : y2[1]) ?? I2;
        f.set(k2, { value: C2, origin: w.origin });
      }
      const u = /* @__PURE__ */ new Map();
      for (const [k2, w] of f)
        wi(k2) && u.set(k2, {
          value: w.value,
          origin: { kind: "inherited", from: $2, origin: w.origin }
        });
      return { computed: f, forChildren: u };
    }, g = /* @__PURE__ */ new Set(), p = (x) => {
      var T2;
      const _ = ((T2 = x.derived) == null ? void 0 : T2.instance) ?? x.sourceNode ?? x.id, $2 = typeof x.sourceDocument == "string" ? x.sourceDocument : null;
      ut(e, x).forEach((l, m) => {
        const f = sn(l.property, l.value);
        if (f === null) return;
        const u = `${x.sourceDocument ?? ""}#${_}#${m}`;
        g.has(u) || (g.add(u), i.push({
          kind: "unsupported-property",
          ...f,
          node: x.id,
          // A span is only meaningful in the entry document's own text; a
          // template's declaration names its file instead.
          ...$2 !== null ? { sourceDocument: $2 } : { at: { in: "uxml", span: l.span } }
        }));
      });
    }, c = (x, _) => {
      p(x);
      const $2 = d({ kind: "element", node: x }, _, x.id);
      r.set(x.id, $2.computed);
      let T2 = $2.forChildren;
      const l = le(x).spec.parts;
      if (l.length > 0) {
        const m = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
        l.forEach((u, y2) => {
          if (u.kind === "leading-text" && !Wt(x, u)) return;
          const k2 = d(
            { kind: "part", owner: x, name: u.name, depth: y2 },
            f.get(Qe(l, y2) ?? -1) ?? $2.forChildren,
            x.id
          );
          m.set(u.name, k2.computed), f.set(y2, k2.forChildren), u.kind !== "leading-text" && (T2 = k2.forChildren);
        }), o.set(x.id, m);
      }
      for (const m of x.children) c(m, T2);
    };
    c(e.root, /* @__PURE__ */ new Map());
    for (const x of t.usable) {
      if (x.builtin === true || s2.has(x)) continue;
      const _ = Ki(x.rule.selectors);
      _.length !== 0 && i.push({
        kind: "unsupported-selector",
        message: `${_.join(", ")} matched nothing; only ${Bt().join(", ")} are drawn with the parts these names refer to`,
        at: { in: "uss", sheet: x.sheet, ...ge(e, x.sheet), span: x.rule.selectorSpan },
        reason: "not-rendered",
        subject: { kind: "selector", selector: Ce(e, x), fragment: _.join(", ") },
        ...xe(e, x.sheet)
      });
    }
    for (const [x, _] of t.declarationWarnings)
      x.nodes = a.get(_) ?? [];
    const h = /* @__PURE__ */ new Set(), b2 = (x) => {
      t.ctx.statesOf({ kind: "element", node: x }).has("checked") && h.add(x.id), x.children.forEach(b2);
    };
    return b2(e.root), { styles: r, partStyles: o, warnings: i, matchedNodes: a, checkedNodes: h };
  }
  function yr(e, n, t, i) {
    const r = hn(e, i), o = mn(e, { kind: "element", node: n }, r).filter(
      (s2) => s2.property === t
    );
    return gn(o), o;
  }
  var xr = [
    {
      id: "text-metrics",
      kind: "unreproducible",
      summary: "Text-dependent layout can be a few pixels off Unity.",
      detail: "A browser measures text with its own font stack; Unity measures with its font asset. Both engines apply the same layout rule, so this is not a layout defect \u2014 it is measured in docs/accuracy.md at 9 of 14 known divergent values, all traced to this one cause."
    },
    {
      id: "wrap-container-height",
      kind: "unspecified",
      summary: "A wrapping container's height can differ from Unity.",
      detail: "Unity's own rule for sizing a container whose children wrap is not yet identified, so there is no confirmed target to match. Tracked in docs/accuracy.md as the one unresolved divergence. One case is measured (6000.7.0f1, m2/y-wrap-inset.json): in a one-line column wrap container 180px wide, Unity stretches its children to the container width (178 and 180px); the preview stretches them to the width of the line (0 and 2px)."
    },
    {
      id: "yoga-percent-without-parent-size",
      kind: "upstream",
      summary: "A main-axis percentage against an unsized parent can resolve differently.",
      detail: "The yoga-layout version this package depends on resolves a main-axis percentage against an indefinite parent differently from the Yoga vendored inside Unity 6000.0.40f1. Not configurable: no available setting reproduces Unity's answer without breaking cases that currently match. Fully deterministic and pinned to a case in docs/accuracy.md \u2014 this always reproduces the same way, it just cannot be fixed from inside this repository."
    }
  ];
  var He = "UnityEngine.UIElements";
  var Nt = new Set(Bt());
  function ar(e, n) {
    function t(r, o) {
      let s2 = r.derived ? /* @__PURE__ */ new Map() : r.namespaceScope ? new Map(Object.entries(r.namespaceScope)) : void 0;
      for (const b2 of r.attributes)
        (b2.name === "xmlns" || b2.name.startsWith("xmlns:")) && (s2 ?? (s2 = new Map(o)), s2.set(b2.name.slice(6), re(b2.value)));
      const a = s2 ?? o, { prefix: d, local: g } = r.name, p = a.get(d ?? "");
      let c = r;
      if (r !== e.root && !r.derived && !fe(r)) {
        if (!d && !p && g.startsWith(He + ".")) {
          const b2 = g.slice(He.length + 1);
          Nt.has(b2) && (c = { ...r, name: { prefix: null, local: b2 } });
        } else if (p && p !== He && p !== "UnityEditor.UIElements" && Nt.has(g)) {
          const b2 = p + "." + g, x = "Unknown type: '" + b2 + "'";
          n.push({
            kind: "unsupported-control",
            node: r.id,
            reason: "not-rendered",
            ...r.sourceDocument && { sourceDocument: r.sourceDocument },
            subject: { kind: "control", type: b2 },
            message: x + ". The preview draws a diagnostic Label."
          }), c = {
            ...r,
            name: { prefix: null, local: "Label" },
            attributes: [{ name: "text", value: x.replaceAll("&", "&amp;"), span: r.spans.openTag }]
          };
        }
      }
      const h = r.children.map((b2) => t(b2, a));
      return h.some((b2, x) => b2 !== r.children[x]) ? { ...c, children: h } : c;
    }
    const i = t(e.root, /* @__PURE__ */ new Map());
    return i === e.root ? e : { ...e, root: i };
  }
  function lr(e, n) {
    const t = (g) => e.slice(g.start, g.end);
    function i(g) {
      return g.spans.closeTag !== null ? g.spans.closeTag.end : Math.max(g.spans.openTag.end, g.spans.inner.end);
    }
    function r(g) {
      return g.includes('"') ? g.includes("'") ? `"${g.replace(/"/g, "&quot;")}"` : `'${g}'` : `"${g}"`;
    }
    function o(g) {
      const p = g.attributes.map((h) => ` ${h.name}=${r(h.value)}`).join(""), c = Gt(g.name);
      return g.spans.closeTag === null ? `<${c}${p} />` : `<${c}${p}>`;
    }
    function s2(g) {
      var b2, x;
      const p = t(g.spans.inner), c = ((b2 = /^[ \t]*\r?\n[ \t]*/.exec(p)) == null ? void 0 : b2[0]) ?? "", h = ((x = /\r?\n[ \t]*$/.exec(p)) == null ? void 0 : x[0]) ?? "";
      return { between: c, before: c, after: h };
    }
    function a(g) {
      const { inner: p } = g.spans;
      if (g.children.length === 0) return t(p);
      if (g.childrenDirty) {
        const { between: b2, before: x, after: _ } = s2(g);
        return x + g.children.map(d).join(b2) + _;
      }
      let c = "", h = p.start;
      for (const b2 of g.children)
        c += e.slice(h, b2.spans.openTag.start), c += d(b2), h = i(b2);
      return c + e.slice(h, p.end);
    }
    function d(g) {
      const p = g.tagDirty ? o(g) : t(g.spans.openTag), c = g.spans.closeTag === null ? "" : t(g.spans.closeTag);
      return p + a(g) + c;
    }
    return e.slice(0, n.spans.openTag.start) + d(n) + e.slice(i(n));
  }
  function ur(e) {
    const n = e.source, t = (p) => n.slice(p.start, p.end);
    function i(p) {
      return p.parts.map((c, h) => {
        const b2 = h === 0 ? "" : c.combinator === "child" ? " > " : " ", x = c.simple.map((_) => {
          switch (_.kind) {
            case "universal":
              return "*";
            case "type":
              return _.name;
            case "class":
              return `.${_.name}`;
            case "name":
              return `#${_.name}`;
            case "pseudo":
              return `:${_.name}`;
            case "unknown":
              return _.text;
          }
        }).join("");
        return b2 + x;
      }).join("");
    }
    function r(p) {
      var $2, T2;
      const c = p.declarations[0];
      if (c === void 0) return { between: "", before: "", after: "" };
      const h = n.lastIndexOf(`
`, c.span.start), b2 = h < 0 ? "" : n.slice(h, c.span.start), x = n.slice(p.selectorSpan.end, p.span.end), _ = ((T2 = ($2 = /\r?\n[ \t]*\}$/.exec(x)) == null ? void 0 : $2[0]) == null ? void 0 : T2.replace(/\}$/, "")) ?? "";
      return { between: `;${b2}`, before: b2, after: `;${_}` };
    }
    function o(p) {
      const c = p.selectorDirty ? p.selectors.map(i).join(", ") : t(p.selectorSpan);
      if (p.declarations.length === 0)
        return c + n.slice(p.selectorSpan.end, p.span.end);
      const h = n.slice(p.selectorSpan.end, p.declarations[0].span.start);
      if (p.declarationsDirty) {
        const { between: _, before: $2, after: T2 } = r(p), l = h.slice(0, h.indexOf("{") + 1), m = p.declarations.map(s2).join(_);
        return `${c}${l}${$2}${m}${T2}}`;
      }
      let b2 = c, x = p.selectorSpan.end;
      for (const _ of p.declarations)
        b2 += n.slice(x, _.span.start), b2 += s2(_), x = _.span.end;
      return b2 + n.slice(x, p.span.end);
    }
    function s2(p) {
      return p.dirty ? `${p.property}: ${p.value}` : t(p.span);
    }
    function a(p) {
      return p.kind === "rule" ? o(p.rule) : t(p.span);
    }
    let d = "", g = 0;
    for (const p of e.items) {
      const c = p.kind === "rule" ? p.rule.span : p.span;
      d += n.slice(g, c.start), d += a(p), g = c.end;
    }
    return d + n.slice(g);
  }
  function cr(e, n, t, i, r = /* @__PURE__ */ new Map()) {
    const o = /* @__PURE__ */ new Map();
    if (i === void 0) return { fonts: o, warnings: [...n] };
    const s2 = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), d = (c, h, b2) => {
      for (; h.kind === "inherited"; ) h = h.origin;
      const x = t(h);
      return JSON.stringify([
        c,
        x.sourceDocument,
        x.at,
        x.at === void 0 ? h.kind === "inline" ? h.node : b2 : null
      ]);
    }, g = [...e];
    for (const [c, h] of r)
      for (const b2 of h.values()) g.push([c, b2]);
    for (const [c, h] of g)
      for (const b2 of ["-unity-font", "-unity-font-definition"]) {
        const x = h.get(b2);
        if (x === void 0) continue;
        const _ = st(x.value);
        if (_ === null) continue;
        const $2 = JSON.stringify([_.path, _.form]);
        if (!s2.has($2)) {
          const f = i(_.path, _.form);
          s2.set($2, typeof f == "string" ? { family: f } : f);
        }
        const T2 = s2.get($2);
        let l = x.origin;
        for (; l.kind === "inherited"; ) l = l.origin;
        const m = d(b2, l, c);
        a.has(m) || a.set(m, T2 === null ? {
          kind: "asset-unresolved",
          message: `${b2}: "${_.path}" was not resolved`,
          node: l.kind === "inline" ? l.node : c,
          subject: { kind: "asset", ..._, role: "font" },
          ...t(l)
        } : null), b2 === "-unity-font-definition" && o.delete(h), T2 !== null && o.set(h, T2);
      }
    const p = n.filter((c) => {
      var b2;
      if (c.reason !== "not-rendered" || ((b2 = c.subject) == null ? void 0 : b2.kind) !== "property") return true;
      const h = JSON.stringify([
        c.subject.property,
        c.sourceDocument,
        c.at,
        c.at === void 0 ? c.node : null
      ]);
      return !a.has(h);
    });
    return { fonts: o, warnings: [...p, ...[...a.values()].filter((c) => c !== null)] };
  }
  function wr(e) {
    const n = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map(), i = (s2) => {
      n.set(s2.id, s2);
      for (const a of s2.children)
        t.set(a.id, s2.id), i(a);
    };
    e.document !== void 0 && i(e.document.root);
    const r = /* @__PURE__ */ new Map(), o = (s2) => {
      var g, p, c, h;
      const a = r.get(s2);
      if (a !== void 0) return a;
      let d;
      for (let b2 = s2; b2 !== void 0; b2 = t.get(b2)) {
        const x = (p = (g = e.styles) == null ? void 0 : g.get(b2)) == null ? void 0 : p.get("display");
        if ((x == null ? void 0 : x.value) === "none") {
          d = { kind: "hidden", by: b2, origin: x.origin };
          break;
        }
      }
      if (d === void 0) {
        const b2 = e.boxes.get(s2);
        if (b2.width === 0 || b2.height === 0) {
          const x = (c = e.styles) == null ? void 0 : c.get(s2), _ = ["width", "height"].some((T2) => {
            var l;
            return /^-?0+(\.0+)?(px|%)?$/.test(((l = x == null ? void 0 : x.get(T2)) == null ? void 0 : l.value) ?? "");
          }), $2 = ((h = n.get(s2)) == null ? void 0 : h.children.filter((T2) => e.boxes.has(T2.id))) ?? [];
          d = !_ && $2.length > 0 && $2.every((T2) => {
            const l = o(T2.id).kind;
            return l === "hidden" || l === "emptied";
          }) ? { kind: "emptied" } : { kind: "collapsed", explicitZero: _ };
        } else d = { kind: "shown" };
      }
      return r.set(s2, d), d;
    };
    for (const s2 of e.boxes.keys()) o(s2);
    return r;
  }
  Pn(
    (e, n) => n === void 0 ? Ct(e) : Ct(e, void 0, { resolveImport: n })
  );
  function bn(e, n = []) {
    var t;
    for (const i of e.children) {
      if (i.name.local === "Style") {
        const r = (t = i.attributes.find((o) => o.name === "src")) == null ? void 0 : t.value;
        r !== void 0 && r.length > 0 && n.push({ url: re(r), scope: e.id });
      }
      bn(i, n);
    }
    return n;
  }
  function dr(e) {
    return e.startsWith("project://") || e.startsWith("/");
  }
  function Ct(e, n, t) {
    var g, p, c;
    const i = Ht(e), r = [...i.warnings], o = [], s2 = [], a = [];
    for (const { url: h, scope: b2 } of bn(i.root)) {
      const x = ((g = t == null ? void 0 : t.resolveImport) == null ? void 0 : g.call(t, h, null)) ?? null;
      if (x === null) {
        r.push({
          kind: "import-unresolved",
          message: (t == null ? void 0 : t.resolveImport) === void 0 ? `<Style src="${h}"> was not loaded: pass resolveImport to read it, or pass the stylesheet text directly. Until then this document renders unstyled.` : `<Style src="${h}"> could not be resolved`,
          node: i.root.id,
          subject: { kind: "import", url: h, from: null }
        });
        continue;
      }
      a.push({ text: x, origin: h, scope: b2 });
    }
    if (n !== void 0 || a.length > 0) {
      const h = /* @__PURE__ */ new Map(), b2 = [];
      let x = 0;
      for (const _ of a) {
        const $2 = x++;
        b2.push({ text: _.text, origin: _.origin, sheet: $2 }), s2.push({ sheet: $2, scope: _.scope });
      }
      if (n !== void 0) {
        const _ = x++;
        b2.push({ text: n, origin: null, sheet: _ }), s2.push({ sheet: _, scope: i.root.id });
      }
      for (; b2.length > 0; ) {
        const _ = b2.shift(), $2 = _.sheet, T2 = lt(_.text, _.origin, $2);
        o.push(T2.sheet), r.push(...T2.warnings);
        for (const l of T2.sheet.items) {
          if (l.kind !== "import") continue;
          const m = dr(l.url) ? l.url : JSON.stringify([l.url, _.origin]);
          if (h.has(m)) {
            const y2 = h.get(m);
            y2 != null && (l.resolvedSheet = y2);
            continue;
          }
          h.set(m, null);
          const f = ((p = t == null ? void 0 : t.resolveImport) == null ? void 0 : p.call(t, l.url, _.origin)) ?? null;
          if (f === null) {
            r.push({
              kind: "import-unresolved",
              message: (t == null ? void 0 : t.resolveImport) === void 0 ? `@import "${l.url}" was not loaded: pass resolveImport to read it` : `@import "${l.url}" could not be resolved`,
              at: { in: "uss", sheet: $2, span: l.span },
              subject: { kind: "import", url: l.url, from: _.origin }
            });
            continue;
          }
          const u = x++;
          h.set(m, u), l.resolvedSheet = u, b2.push({ text: f, origin: l.url, sheet: u });
        }
      }
    }
    const d = { source: e, root: i.root, sheets: o, styleRoots: s2, warnings: r };
    for (const h of r)
      ((c = h.at) == null ? void 0 : c.in) === "uss" && Object.assign(h.at, ge(d, h.at.sheet));
    return Bn(d, t == null ? void 0 : t.resolveImport), d;
  }
  function vr(e) {
    const n = e.sheets[0];
    return {
      uxml: lr(e.source, e.root),
      // Only the sheet passed to `parse` round-trips. `@import`ed sheets (Phase 3)
      // are separate files and are not this function's to write.
      uss: n === void 0 ? "" : ur(n)
    };
  }
  function fr(e) {
    const n = /* @__PURE__ */ new Map(), t = [];
    for (const i of e) {
      const r = { ...i }, o = r.at === void 0 ? void 0 : JSON.stringify([r.kind, r.message, r.sourceDocument ?? null, r.at]);
      (o === void 0 ? void 0 : n.get(o)) === void 0 && (o !== void 0 && n.set(o, r), t.push(r));
    }
    return t;
  }
  function kr(e, n, t) {
    const i = t == null ? void 0 : t.theme, r = i === "runtime" || i === "editor" ? i : Fe, o = i === void 0 || i === r ? [] : [{
      kind: "malformed",
      reason: "invalid-value",
      message: `Unknown theme '${String(i)}' in the theme option; drew the default theme '${r}'. Accepted: 'runtime', 'editor'.`
    }], s2 = n.ownerDocument, a = (t == null ? void 0 : t.size) ?? {
      width: n.clientWidth,
      height: n.clientHeight
    }, d = ii(e), g = [], p = ar(d.document, g), c = sr(p, {
      theme: r,
      ...(t == null ? void 0 : t.activeStates) === void 0 ? {} : { activeStates: t.activeStates },
      ...(t == null ? void 0 : t.states) === void 0 ? {} : { states: t.states }
    }), h = (t == null ? void 0 : t.measureText) ?? oi(s2), b2 = rr(p, c.matchedNodes), x = cr(
      c.styles,
      c.warnings,
      b2,
      t == null ? void 0 : t.resolveFont,
      c.partStyles
    ), _ = zi(p.root, c.styles, t == null ? void 0 : t.resolveAsset, b2, s2), $2 = di(p.root, c.styles, c.partStyles, {
      images: _.byNode,
      theme: r,
      size: a,
      measureText: h,
      fonts: x.fonts,
      locate: b2
    });
    let T2;
    try {
      T2 = Hi(p.root, $2.boxes, $2.parts, c.styles, n, {
        document: s2,
        checkedNodes: c.checkedNodes,
        theme: r,
        fonts: x.fonts,
        resolveAsset: t == null ? void 0 : t.resolveAsset,
        images: _.byNode,
        locate: b2
      });
    } catch (m) {
      throw $2.dispose(), m;
    }
    let l = false;
    return {
      theme: r,
      warnings: fr([
        ...o,
        ...d.warnings,
        ...g,
        ...x.warnings.filter((m) => !T2.appliedTint(m)),
        ..._.warnings,
        ...$2.warnings,
        ...T2.warnings
      ]),
      elements: T2.elements,
      boxes: $2.boxes,
      document: p,
      styles: c.styles,
      partStyles: c.partStyles,
      dispose() {
        l || (l = true, $2.dispose(), n.replaceChildren());
      }
    };
  }

  // node_modules/uxml-preview/dist/svg.js
  var import_saxes = __toESM(require_saxes(), 1);
  var S = "http://www.w3.org/2000/svg";
  var j = /* @__PURE__ */ new Set(["path", "rect", "circle", "ellipse", "polygon", "polyline", "line"]);
  var k = /* @__PURE__ */ new Set(["linearGradient", "radialGradient"]);
  var $ = /* @__PURE__ */ new Set(["svg", "defs", "g", "clipPath"]);
  var F = /* @__PURE__ */ new Set(["fill", "stroke", "stop-color"]);
  var I = /* @__PURE__ */ new Set([
    "x",
    "y",
    "x1",
    "y1",
    "x2",
    "y2",
    "cx",
    "cy",
    "r",
    "rx",
    "ry",
    "fx",
    "fy",
    "width",
    "height",
    "offset",
    "opacity",
    "fill-opacity",
    "stroke-opacity",
    "stop-opacity",
    "stroke-width",
    "stroke-miterlimit",
    "stroke-dashoffset"
  ]);
  var R = {
    "stroke-linecap": ["butt", "round", "square"],
    "stroke-linejoin": ["miter", "round", "bevel"],
    "fill-rule": ["nonzero", "evenodd"],
    "clip-rule": ["nonzero", "evenodd"],
    gradientUnits: ["userSpaceOnUse", "objectBoundingBox"],
    spreadMethod: ["pad", "reflect", "repeat"]
  };
  var N = class {
    constructor(i, n) {
      this.reason = i, this.detail = n;
    }
  };
  function s(t, i) {
    throw new N(t, i);
  }
  var C = /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/y;
  function y(t, i) {
    var e;
    C.lastIndex = i;
    const n = (e = C.exec(t)) == null ? void 0 : e[0];
    return (!n || !Number.isFinite(Number(n))) && s("invalid", "number"), n;
  }
  function b(t) {
    return t.trim().split(/(?:\s*,\s*|\s+)/).map((i) => (y(i, 0) !== i && s("invalid", "number list"), Number(i)));
  }
  function T(t) {
    const i = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
    /^[mM]/.test(t) || s("invalid", "path start");
    let n = "", e = 0;
    function c() {
      for (; e < t.length && /\s/.test(t[e]); ) e++;
    }
    for (; e < t.length; ) {
      const f = t[e].toUpperCase();
      Object.hasOwn(i, f) ? (n = f, e++, c()) : n === "Z" && s("invalid", "path after close");
      const u = i[n];
      for (let p = 0; p < u; p++)
        n === "A" && (p === 3 || p === 4) ? (t[e] !== "0" && t[e] !== "1" && s("invalid", "arc flag"), e++) : e += y(t, e).length, c(), t[e] === "," && (e++, c(), (e === t.length || /[a-z]/i.test(t[e])) && s("invalid", "path comma"));
    }
  }
  function X(t) {
    function i(f) {
      if (f === void 0) return;
      const u = Number.parseFloat(f);
      if (u > 0 || s("invalid", "viewport"), !f.endsWith("%"))
        return u > 16384 && s("limit", "viewport"), u;
    }
    const n = i(t.width), e = i(t.height);
    let c;
    if (t.viewBox !== void 0) {
      const f = b(t.viewBox);
      (f.length !== 4 || f[2] <= 0 || f[3] <= 0) && s("invalid", "viewBox"), c = f[2] / f[3];
    }
    return n && e && (c = n / e), c !== void 0 && (!Number.isFinite(c) || c <= 0) && s("invalid", "aspect ratio"), { ...n && { width: n }, ...e && { height: e }, ...c && { aspectRatio: c } };
  }
  var Y = {
    matrix: [6],
    translate: [1, 2],
    scale: [1, 2],
    rotate: [1, 3],
    skewX: [1],
    skewY: [1]
  };
  function E(t, i) {
    if (!(t === "id" && /^[\w.-]+$/.test(i))) {
      if (t === "viewBox") {
        b(i);
        return;
      }
      if (!(t === "preserveAspectRatio" && /^(none|x(Min|Mid|Max)Y(Min|Mid|Max)( (meet|slice))?)$/.test(i))) {
        if (t === "d") return T(i);
        if (!(t === "points" && b(i).length % 2 === 0) && !(t === "stroke-dasharray" && (i === "none" || b(i).every((n) => n >= 0)))) {
          if (t === "transform" || t === "gradientTransform") {
            const n = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^()]*)\)\s*/y;
            (!i || i.endsWith(",")) && s("invalid", t);
            let e = 0;
            for (; e < i.length; ) {
              n.lastIndex = e;
              const c = n.exec(i);
              if (c || s("invalid", t), Y[c[1]].includes(b(c[2]).length) || s("invalid", t), e = n.lastIndex, i[e] === ",")
                for (e++; e < i.length && /\s/.test(i[e]); ) e++;
            }
            return;
          }
          if (I.has(t)) {
            const n = i.slice(y(i, 0).length);
            if (/^(width|height|r|rx|ry|stroke-width)$/.test(t) && Number.parseFloat(i) < 0 && s("invalid", t), n === "" || n === "%" || n === "px") return;
            s("unsupported", t + " unit");
          }
          if (!(Object.hasOwn(R, t) && R[t].includes(i))) {
            if (F.has(t)) {
              if (/^(?:[a-z]+|#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8}))$/i.test(i)) return;
              const n = /^(rgba?)\(([^()]*)\)$/i.exec(i);
              if (n) {
                const e = n[2].split(",").map((c) => c.trim().replace(/%$/, ""));
                (e.length !== n[1].length || e.some((c) => y(c, 0) !== c)) && s("invalid", t);
                return;
              }
            }
            t === "clip-path" && i === "none" || ((/^on/i.test(t) || t === "href" || /url\s*\(/i.test(i)) && s("unsafe", t), s("unsupported", t));
          }
        }
      }
    }
  }
  var P = /^(?:none|white|#fff|#ffffff)$/i;
  function L(t) {
    if (t.length > 1048576 || new TextEncoder().encode(t).length > 1048576)
      return { ok: false, reason: "limit", detail: "bytes" };
    const n = [], e = [], c = /* @__PURE__ */ new Map(), f = [];
    let u = "", p = {}, B, M = true, z = 0, U = 0;
    const w = new import_saxes.SaxesParser({ xmlns: true });
    w.on("error", () => s("invalid", "XML")), w.on("doctype", () => s("unsafe", "DOCTYPE")), w.on("processinginstruction", () => s("unsafe", "processing instruction")), w.on("attribute", () => {
      ++U > 16384 && s("limit", "attributes");
    });
    const x = (a) => a === "title" || a === "desc", A = (a) => {
      var o;
      a.trim() && !x((o = e.at(-1)) == null ? void 0 : o.tag) && s("invalid", "text content");
    };
    w.on("text", A), w.on("cdata", A), w.on("opentag", (a) => {
      (++z > 4096 || e.length >= 64) && s("limit", "elements or depth");
      const o = e.at(-1), r = a.local;
      o || (u = a.uri), (u !== S && u !== "" || a.uri !== u) && s("unsupported", "namespace"), !o && r !== "svg" && s("invalid", "root"), o && r === "svg" && s("unsupported", "nested viewport"), (r === "script" || r === "foreignObject") && s("unsafe", r), !j.has(r) && !$.has(r) && !k.has(r) && r !== "stop" && !x(r) && s("unsupported", r), o && !x(r) && (k.has(o.tag) ? r !== "stop" : !$.has(o.tag) || r === "stop") && s("invalid", "parent");
      const m = r === "clipPath" || !!(o != null && o.inClip);
      o != null && o.inClip && !j.has(r) && !x(r) && s("unsupported", "clip content");
      const d = /* @__PURE__ */ Object.create(null);
      for (const l of Object.values(a.attributes)) {
        if (l.uri === "http://www.w3.org/2000/xmlns/" || l.uri === "http://www.w3.org/XML/1998/namespace" && l.local === "space" || !l.uri && !l.prefix && (/^data-[\w.-]+$/.test(l.local) || !o && (l.local === "version" || l.local === "baseProfile"))) continue;
        (l.uri || l.prefix) && s("unsupported", l.name);
        const h = l.local, g = l.value.trim(), O = /^url\(\s*(['"]?)#([\w.-]+)\1\s*\)$/.exec(g);
        O && (h === "fill" || h === "stroke" || h === "clip-path") ? ((m || k.has(r) || r === "stop") && s("unsupported", "nested reference"), f.push({ id: O[2], clip: h === "clip-path" }), d[h] = "url(#" + O[2] + ")") : (E(h, g), d[h] = g);
      }
      if (d.id !== void 0 && (c.has(d.id) && s("invalid", "duplicate id"), c.set(d.id, r)), !o) {
        p = X(d);
        const l = d.viewBox ?? (p.width && p.height ? "0 0 " + p.width + " " + p.height : void 0);
        l && d.preserveAspectRatio !== "none" && (B = l);
      }
      const v = {
        tag: r,
        fill: d.fill ?? (o == null ? void 0 : o.fill) ?? "black",
        stroke: d.stroke ?? (o == null ? void 0 : o.stroke) ?? "none",
        inClip: m,
        inDefs: r === "defs" || !!(o != null && o.inDefs)
      };
      if (e.push(v), !x(r)) {
        j.has(r) && !m && !v.inDefs && M && (M = (r === "line" || P.test(v.fill)) && P.test(v.stroke)), n.push("<" + r + (o ? "" : ' xmlns="' + S + '"'));
        for (const [l, h] of Object.entries(d))
          n.push(" " + l + '="' + h.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;") + '"');
        n.push(">");
      }
    }), w.on("closetag", () => {
      const a = e.pop().tag;
      x(a) || n.push("</" + a + ">");
    });
    try {
      w.write(t).close();
      for (const { id: l, clip: h } of f) {
        const g = c.get(l);
        (!g || !(h ? g === "clipPath" : k.has(g))) && s("invalid", "local reference");
      }
      const a = (l) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(l), o = n.join(""), r = a(o);
      if (!B) return { ok: true, url: r, whiteOnly: M, ...p };
      const m = o.indexOf(">"), d = o.slice(0, m).replace(/ (preserveAspectRatio|viewBox)="[^"]*"/g, ""), v = a(d + ' viewBox="' + B + '" preserveAspectRatio="none"' + o.slice(m));
      return { ok: true, url: r, stretchUrl: v, whiteOnly: M, ...p };
    } catch (a) {
      if (!(a instanceof N)) throw a;
      return { ok: false, reason: a.reason, detail: a.detail };
    }
  }

  // ../../../tmp/uxml-entry-xeGYV9/entry.js
  globalThis.UxmlCore = { ...dist_exports, prepareSvg: L };
})();
/*! Bundled license information:

xmlchars/xml/1.0/ed5.js:
  (**
   * Character classes and associated utilities for the 5th edition of XML 1.0.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)

xmlchars/xml/1.1/ed2.js:
  (**
   * Character classes and associated utilities for the 2nd edition of XML 1.1.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)

xmlchars/xmlns/1.0/ed3.js:
  (**
   * Character class utilities for XML NS 1.0 edition 3.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)
*/
