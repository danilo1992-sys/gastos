export default function Sidebar() {
  return (
    <>
      <button
        type="button"
        className="btn btn-text max-sm:btn-square sm:hidden"
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls="collapsible-mini-sidebar"
        data-overlay="#collapsible-mini-sidebar"
      >
        <span className="icon-[tabler--menu-2] size-5" />
      </button>

      <aside
        id="collapsible-mini-sidebar"
        className="overlay [--auto-close:sm] overlay-minified:w-17 sm:shadow-none overlay-open:translate-x-0 drawer drawer-start hidden w-66 sm:absolute sm:z-0 sm:flex sm:translate-x-0 border-e border-base-content/20"
        role="dialog"
        tabIndex={-1}
      >
        <div className="drawer-header overlay-minified:px-3.75 py-2 w-full flex items-center justify-between gap-3">
          <h3 className="drawer-title text-xl font-semibold overlay-minified:hidden">
            FlyonUI
          </h3>
          <div className="hidden sm:block">
            {/* Toggle Button */}
            <button
              type="button"
              className="btn btn-circle btn-text"
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="collapsible-mini-sidebar"
              aria-label="Minify navigation"
              data-overlay-minifier="#collapsible-mini-sidebar"
            >
              <span className="icon-[tabler--menu-2] size-5" />
              <span className="sr-only">Navigation Toggle</span>
            </button>
            {/* End Toggle Button */}
          </div>
        </div>
        <div className="drawer-body px-2 pt-4">
          <ul className="menu p-0">
            <li>
              <a href="/">
                <span className="icon-[tabler--home] size-5" />
                <span className="overlay-minified:hidden">Home</span>
              </a>
            </li>
            <li>
              <a href="/account">
                <span className="icon-[tabler--user] size-5" />
                <span className="overlay-minified:hidden">Account</span>
              </a>
            </li>
            <li>
              <a href="/notifications">
                <span className="icon-[tabler--message] size-5" />
                <span className="overlay-minified:hidden">Notifications</span>
              </a>
            </li>
            <li className="dropdown relative [--adaptive:none] [--strategy:static] overlay-minified:[--adaptive:adaptive] overlay-minified:[--strategy:fixed] overlay-minified:[--offset:15] overlay-minified:[--trigger:hover] overlay-minified:[--placement:right-start]">
              <button
                id="dropdown-default"
                type="button"
                className="dropdown-toggle"
                aria-haspopup="menu"
                aria-expanded="false"
                aria-label="Dropdown"
              >
                <span className="icon-[tabler--apps] size-5" />
                <span className="overlay-minified:hidden">Apps</span>
                <span className="icon-[tabler--chevron-down] dropdown-open:rotate-180 size-4 overlay-minified:hidden" />
              </button>
              <ul
                className="dropdown-menu mt-0 shadow-none overlay-minified:shadow-md overlay-minified:shadow-base-300/20 dropdown-open:opacity-100 hidden min-w-60 overlay-minified:before:absolute overlay-minified:before:-start-4 overlay-minified:before:top-0 overlay-minified:before:h-full overlay-minified:before:w-4 before:bg-transparent"
                aria-labelledby="dropdown-default"
              >
                <li>
                  <a href="/email">
                    <span className="icon-[tabler--mail] size-5" />
                    Email
                  </a>
                </li>
                <li>
                  <a href="/calendar">
                    <span className="icon-[tabler--calendar] size-5" />
                    Calendar
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a href="/product">
                <span className="icon-[tabler--shopping-bag] size-5" />
                <span className="overlay-minified:hidden">Product</span>
              </a>
            </li>
            <li>
              <a href="/signin">
                <span className="icon-[tabler--login] size-5" />
                <span className="overlay-minified:hidden">Sign In</span>
              </a>
            </li>
            <li>
              <a href="/signout">
                <span className="icon-[tabler--logout-2] size-5" />
                <span className="overlay-minified:hidden">Sign Out</span>
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
