-- ============================================================
-- DEVFLASH - SEED.SQL
-- Initialisation des données
-- ============================================================

BEGIN;


-- ============================================================
-- TABLE : Stack
-- ============================================================

INSERT INTO Stack (stack_name, slug)
VALUES
    ('JavaScript', 'javascript'),
    ('TypeScript', 'typescript'),
    ('React', 'react'),
    ('Node.js', 'node-js'),
    ('HTML', 'html'),
    ('CSS', 'css'),
    ('SQL', 'sql')
ON CONFLICT DO NOTHING;


-- ============================================================
-- TABLE : Category
-- ============================================================

INSERT INTO Category (category_name, description, stack_id)

SELECT
    categories.category_name,
    categories.description,
    stack.stack_id

FROM (
    VALUES

    -- JavaScript
    ('javascript', 'Array',
     'Les méthodes et propriétés permettant de manipuler les tableaux JavaScript.'),

    ('javascript', 'String',
     'Les méthodes et propriétés permettant de manipuler les chaînes de caractères JavaScript.'),

    ('javascript', 'Object',
     'Les méthodes et propriétés permettant de manipuler les objets JavaScript.'),

    ('javascript', 'Function',
     'Les notions fondamentales relatives aux fonctions JavaScript.'),

    ('javascript', 'Promise',
     'Les mécanismes permettant de gérer les opérations asynchrones en JavaScript.'),

    ('javascript', 'DOM',
     'Les méthodes et propriétés permettant de manipuler le Document Object Model.'),

    ('javascript', 'Async/Await',
     'Les mécanismes permettant de simplifier la gestion du code asynchrone.'),

    -- TypeScript
    ('typescript', 'Types',
     'Les différents types de données disponibles en TypeScript.'),

    ('typescript', 'Interfaces',
     'Les structures permettant de définir les contrats des objets TypeScript.'),

    ('typescript', 'Generics',
     'Les mécanismes permettant de créer des composants réutilisables et typés.'),

    ('typescript', 'Classes',
     'Les notions relatives à la programmation orientée objet en TypeScript.'),

    -- React
    ('react', 'Components',
     'Les concepts fondamentaux liés à la création de composants React.'),

    ('react', 'Hooks',
     'Les hooks permettant de gérer les états et les comportements des composants React.'),

    ('react', 'Props',
     'Les mécanismes permettant de transmettre des données entre composants React.'),

    ('react', 'Events',
     'La gestion des événements utilisateur dans les composants React.'),

    -- Node.js
    ('node-js', 'Modules',
     'Les mécanismes permettant de structurer et partager du code avec Node.js.'),

    ('node-js', 'File System',
     'Les fonctionnalités permettant de manipuler les fichiers et répertoires.'),

    ('node-js', 'HTTP',
     'Les fonctionnalités permettant de créer et gérer des communications HTTP.'),

    ('node-js', 'Events',
     'Les mécanismes de gestion des événements dans Node.js.'),

    -- HTML
    ('html', 'Elements',
     'Les différentes balises permettant de structurer un document HTML.'),

    ('html', 'Forms',
     'Les éléments permettant de créer et gérer des formulaires HTML.'),

    ('html', 'Semantic HTML',
     'Les éléments permettant de donner du sens à la structure d''une page HTML.'),

    -- CSS
    ('css', 'Selectors',
     'Les mécanismes permettant de cibler les éléments HTML à styliser.'),

    ('css', 'Flexbox',
     'Les propriétés permettant de créer des mises en page flexibles.'),

    ('css', 'Grid',
     'Les propriétés permettant de créer des mises en page en grille.'),

    ('css', 'Positioning',
     'Les mécanismes permettant de contrôler le positionnement des éléments.'),

    -- SQL
    ('sql', 'Queries',
     'Les instructions permettant d''interroger et manipuler les bases de données.'),

    ('sql', 'Joins',
     'Les opérations permettant de combiner des données provenant de plusieurs tables.'),

    ('sql', 'Constraints',
     'Les règles permettant de garantir la cohérence et l''intégrité des données.')

) AS categories(stack_slug, category_name, description)

JOIN Stack AS stack
    ON stack.slug = categories.stack_slug

ON CONFLICT (category_name, stack_id) DO NOTHING;


-- ============================================================
-- TABLE : Flashcard
-- ============================================================

INSERT INTO Flashcard (
    ref_flashcard,
    title,
    definition,
    doc_url,
    category_id
)

SELECT
    flashcards.ref_flashcard,
    flashcards.title,
    flashcards.definition,
    flashcards.doc_url,
    category.category_id

FROM (
    VALUES

    (
        'JS-ARRAY-001',
        'push()',
        'Une méthode qui ajoute un ou plusieurs éléments à la fin d''un tableau et retourne sa nouvelle longueur.',
        'https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/push',
        'javascript',
        'Array'
    ),

    (
        'JS-ARRAY-002',
        'pop()',
        'Une méthode qui supprime le dernier élément d''un tableau et retourne cet élément.',
        'https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/pop',
        'javascript',
        'Array'
    ),

    (
        'JS-ARRAY-003',
        'includes()',
        'Une méthode qui vérifie si un tableau contient une certaine valeur et retourne true ou false.',
        'https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/includes',
        'javascript',
        'Array'
    ),

    (
        'JS-ARRAY-004',
        'shift()',
        'Une méthode qui supprime le premier élément d''un tableau et retourne cet élément.',
        'https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/shift',
        'javascript',
        'Array'
    ),

    (
        'JS-ARRAY-005',
        'unshift()',
        'Une méthode qui ajoute un ou plusieurs éléments au début d''un tableau et retourne sa nouvelle longueur.',
        'https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift',
        'javascript',
        'Array'
    )

) AS flashcards(
    ref_flashcard,
    title,
    definition,
    doc_url,
    stack_slug,
    category_name
)

JOIN Stack AS stack
    ON stack.slug = flashcards.stack_slug

JOIN Category AS category
    ON category.stack_id = stack.stack_id
    AND category.category_name = flashcards.category_name

ON CONFLICT (ref_flashcard) DO NOTHING;


-- ============================================================
-- TABLE : Role
-- ============================================================

INSERT INTO Role (role_name)
VALUES
    ('ADMIN'),
    ('USER')
ON CONFLICT DO NOTHING;


-- ============================================================
-- FIN DU SEED
-- ============================================================

COMMIT;